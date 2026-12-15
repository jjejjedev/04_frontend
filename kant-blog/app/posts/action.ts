"use server";

/**
 * useActrion State에 연결하는 서버 전용 함수
 * _prev 언더스코어: 반환된 데이터가 없다는 뜻을 나타냄/ 이전 결과 메시지, _ 데이터가 없음을 표시하는 관례
 * formData : 넘어온 폼 데이터
 */

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 테스트용 2초 지연
  // await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  const title = String(formData.get("title")).trim();
  // 클라이언트로 부터 전송 받은 데이터
  const content = String(formData.get("content") || "").trim();

  // 제목, 내용 확인
  if (!title || !content) {
    return "제목과 내용을 입력하세요.";
  }

  console.log(title, content);
  // DB Insert 로직
  return "서버전송 완료";
}
