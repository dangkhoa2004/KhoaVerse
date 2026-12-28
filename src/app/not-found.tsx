import type { Metadata } from "next";
import { Message } from "@/components/layout/Message";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

export default function NotFound() {
  return <Message kind="notFound" />;
}
