"use server";

import { pool } from "@/lib/db";
import { isValidMemberId } from "@/lib/members";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";
import { randomBytes, scryptSync } from "node:crypto";

// 회원가입
export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");

  // 입력값 확인
  if (!email || !name || !password || !passwordConfirm) {
    return "모든 항목을 입력해주세요.";
  }

  if (email.indexOf("@") < 1) {
    return "이메일을 올바르게 입력해주세요.";
  }

  if (name.length < 2 || name.length > 20) {
    return "이름은 2~20자로 입력해주세요.";
  }

  if (password !== passwordConfirm) {
    return "비밀번호가 일치하지 않습니다.";
  }

  try {
    // 비밀번호 해시 처리
    const salt = randomBytes(16).toString("hex");
    const hash = scryptSync(password, salt, 64).toString("hex");

    // 회원 저장
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, `${salt}:${hash}`],
    );
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23505") {
      return "이미 가입된 이메일입니다.";
    }

    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

// 회원 수정
export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();

  // 입력값 확인
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호입니다.";
  }

  if (!email || !name) {
    return "이메일과 이름을 입력해주세요.";
  }

  if (email.indexOf("@") < 1) {
    return "이메일을 올바르게 입력해주세요.";
  }

  if (name.length < 2 || name.length > 20) {
    return "이름은 2~20자로 입력해주세요.";
  }

  try {
    // 회원 정보 수정
    const result = await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );

    if (result.rowCount === 0) {
      return "수정할 회원이 없습니다.";
    }
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23505") {
      return "이미 가입된 이메일입니다.";
    }

    console.error(error);
    return "회원 수정에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

// 회원 삭제
export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));

  // 회원 번호 확인
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호입니다.";
  }

  try {
    // 회원 삭제
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [id],
    );

    if (result.rowCount === 0) {
      return "삭제할 회원이 없습니다.";
    }
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}
