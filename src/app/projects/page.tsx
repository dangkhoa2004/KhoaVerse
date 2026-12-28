import { redirect } from "next/navigation";

/** Danh sách dự án nằm trong trang chủ. */
export default function ProjectsIndex() {
  redirect("/#projects");
}
