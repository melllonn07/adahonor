type SendFonnteParams = {
  target: string;
  message: string;
};

type FonnteResponse = {
  status: boolean;
  reason?: string;
  id?: string[];
  process?: string;
};

export async function sendFonnteMessage({
  target,
  message,
}: SendFonnteParams): Promise<FonnteResponse> {
  const token = process.env.FONNTE_TOKEN;

  if (!token) {
    throw new Error("FONNTE_TOKEN belum dikonfigurasi");
  }

  const formData = new FormData();

  formData.append("target", target);
  formData.append("message", message);

  const response = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: {
      Authorization: token,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.reason || "Gagal mengirim pesan melalui Fonnte");
  }

  return data;
}
