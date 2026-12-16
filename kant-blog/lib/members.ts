import { connection } from "next/server";
import { pool } from "@/lib/db";
import type { Member } from "@/lib/types";

// 회원 번호가 양의 정수인지 확인
export function isValidMemberId(id: number): boolean {
  return Number.isInteger(id) && id > 0;
}

// 회원 전체 조회
export async function getMembers(): Promise<Member[]> {
  await connection();

  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );

  return result.rows;
}

// 회원 한 명 조회
export async function getMember(id: number): Promise<Member | undefined> {
  await connection();

  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );

  return result.rows[0];
}
