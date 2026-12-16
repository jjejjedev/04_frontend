// 게시글 형태로 객체 타입 선언
export type Post = {
  id: number;
  title: string;
  content: string;
};

export type Member = {
  id: number;
  email: string;
  name: string;
  created_at: Date;
};
