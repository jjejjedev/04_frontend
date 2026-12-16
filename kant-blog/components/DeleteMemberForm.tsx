"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

export default function DeleteMemberForm({ id }: { id: number }) {
  const [message, formAction, pending] = useActionState(deleteMember, "");

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중..." : "회원 삭제"}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
