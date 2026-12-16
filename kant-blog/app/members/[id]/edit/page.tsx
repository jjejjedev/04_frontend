import { notFound } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import DeleteMemberForm from "@/components/DeleteMemberForm";
import { getMember, isValidMemberId } from "@/lib/members";
import { updateMember } from "../../actions";

export default async function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const memberId = Number(id);

  if (!/^\d+$/.test(id) || !isValidMemberId(memberId)) notFound();

  const member = await getMember(memberId);

  if (!member) notFound();

  return (
    <main>
      <h1>회원 수정</h1>
      <MemberForm action={updateMember} member={member} />
      <DeleteMemberForm id={member.id} />
    </main>
  );
}
