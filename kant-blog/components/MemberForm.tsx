"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

type Props = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: Props) {
  const [message, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction}>
      {member && <input type="hidden" name="id" value={member.id} />}

      <p>
        <label>
          이메일
          <input
            type="email"
            name="email"
            defaultValue={member?.email ?? ""}
            required
          />
        </label>
      </p>

      <p>
        <label>
          이름
          <input
            type="text"
            name="name"
            defaultValue={member?.name ?? ""}
            required
          />
        </label>
      </p>

      {!member && (
        <>
          <p>
            <label>
              비밀번호
              <input type="password" name="password" required />
            </label>
          </p>

          <p>
            <label>
              비밀번호 확인
              <input type="password" name="passwordConfirm" required />
            </label>
          </p>
        </>
      )}

      {message && <p>{message}</p>}

      <button type="submit" disabled={pending}>
        {pending ? "처리 중..." : member ? "수정하기" : "가입하기"}
      </button>
    </form>
  );
}
