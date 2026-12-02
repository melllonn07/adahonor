type SendFonnteParams = {
  target: string;
  message: string;
  delay?: string;
  schedule?: number;
};

type FonnteResponse = {
  status: boolean;
  reason?: string;
  detail?: string;
  id?: string[];
  process?: string;
};

export type FonnteBatchRecipient = {
  employeeId?: string;
  name?: string;
  target: string;
  message: string;
};

export type FonnteBatchItemResult = {
  employeeId?: string;
  name?: string;
  phone: string;
  success: boolean;
  reason?: string;
};

export type FonnteBatchResult = {
  total: number;
  sent: number;
  failed: number;
  results: FonnteBatchItemResult[];
};

const DEFAULT_DELAY_SECONDS = 60;
const DEFAULT_BATCH_CHUNK_SIZE = 100;

export async function sendFonnteMessage({
  target,
  message,
  delay,
  schedule,
}: SendFonnteParams): Promise<FonnteResponse> {
  const token = process.env.FONNTE_TOKEN;

  if (!token) {
    throw new Error("FONNTE_TOKEN belum dikonfigurasi");
  }

  const formData = new FormData();

  formData.append("target", target);
  formData.append("message", message);

  if (delay !== undefined) {
    formData.append("delay", delay);
  }

  if (schedule !== undefined) {
    formData.append("schedule", String(schedule));
  }

  const response = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: {
      Authorization: token,
    },
    body: formData,
  });

  const data: FonnteResponse = await response.json();

  if (!response.ok) {
    throw new Error(data?.reason || "Gagal mengirim pesan melalui Fonnte");
  }

  return data;
}

/**
 * Mengirim banyak pesan ke Fonnte menggunakan parameter batch `data` dengan jeda
 * per kontak ditangani di sisi server Fonnte agar tidak terkena timeout HTTP.
 */
export async function sendFonnteBatch(
  recipients: FonnteBatchRecipient[],
  options?: {
    delaySeconds?: number;
    chunkSize?: number;
  },
): Promise<FonnteBatchResult> {
  const token = process.env.FONNTE_TOKEN;

  if (!token) {
    throw new Error("FONNTE_TOKEN belum dikonfigurasi");
  }

  const delaySeconds = options?.delaySeconds ?? DEFAULT_DELAY_SECONDS;
  const chunkSize = options?.chunkSize ?? DEFAULT_BATCH_CHUNK_SIZE;

  const results: FonnteBatchItemResult[] = [];
  const validRecipients: FonnteBatchRecipient[] = [];

  for (const recipient of recipients) {
    const trimmedTarget = recipient.target?.trim() ?? "";

    if (!trimmedTarget) {
      results.push({
        employeeId: recipient.employeeId,
        name: recipient.name,
        phone: recipient.target ?? "",
        success: false,
        reason: "Nomor WhatsApp kosong",
      });
      continue;
    }

    validRecipients.push({
      ...recipient,
      target: trimmedTarget,
    });
  }

  const baseSchedule = Math.floor(Date.now() / 1000);

  for (let startIndex = 0; startIndex < validRecipients.length; startIndex += chunkSize) {
    const chunk = validRecipients.slice(startIndex, startIndex + chunkSize);
    const isSubsequentChunk = startIndex > 0;

    const payload = chunk.map((item, idx) => {
      const entry: {
        target: string;
        message: string;
        delay: string;
        schedule?: number;
      } = {
        target: item.target,
        message: item.message,
        delay: String(delaySeconds),
      };

      // Chunk lanjutan dijadwalkan agar tetap menjaga jeda antar kontak lintas chunk.
      if (isSubsequentChunk) {
        entry.schedule = baseSchedule + (startIndex + idx) * delaySeconds;
      }

      return entry;
    });

    const formData = new FormData();
    formData.append("data", JSON.stringify(payload));

    try {
      const response = await fetch("https://api.fonnte.com/send", {
        method: "POST",
        headers: {
          Authorization: token,
        },
        body: formData,
      });

      const data: FonnteResponse = await response.json();
      console.log("FONNTE BATCH RESPONSE:", data);

      const isSuccess = response.ok && Boolean(data?.status);
      const reason = isSuccess
        ? data?.detail || data?.process || "Masuk antrean Fonnte"
        : data?.reason || "Gagal mengirim pesan melalui Fonnte";

      for (const item of chunk) {
        results.push({
          employeeId: item.employeeId,
          name: item.name,
          phone: item.target,
          success: isSuccess,
          reason,
        });
      }
    } catch (error) {
      const reason =
        error instanceof Error ? error.message : "Gagal menghubungi Fonnte";

      for (const item of chunk) {
        results.push({
          employeeId: item.employeeId,
          name: item.name,
          phone: item.target,
          success: false,
          reason,
        });
      }
    }
  }

  const sent = results.filter((item) => item.success).length;
  const failed = results.length - sent;

  return {
    total: results.length,
    sent,
    failed,
    results,
  };
}
