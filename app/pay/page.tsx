import { redirect } from "next/navigation";

export default function PayRedirectPage() {
  redirect("/products");
}
