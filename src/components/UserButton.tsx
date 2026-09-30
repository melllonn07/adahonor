"use client";

import { Button, Dropdown, Label } from "@heroui/react";
import { UserRoundKey } from "lucide-react";
import { LogoutButton } from "./features/auth/LogoutButton";

export function UserButton() {
  return (
    <Dropdown>
      <Button
        aria-label="Menu"
        size="sm"
        className="bg-gray-900 text-white text-sm"
      >
        Menu
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
          <Dropdown.Item id="ubah-password" textValue="Ubah Password">
            <UserRoundKey />
            <Label>Ubah Password</Label>
          </Dropdown.Item>

          <Dropdown.Item id="logout" textValue="Logout">
            <LogoutButton />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
