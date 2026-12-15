import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/** public/images/profile.jpg => /images/profile.jpg
       *<img src="" />
       * eager : 바로 로딩
       * lazy : 스크롤 다운했을 때 이미지 근처를 랜더링할 때 로딩
       */}
      <Image
        src="/images/profile.jpg"
        alt="개발자 프로필 사진"
        width={200}
        height={160}
        loading="eager"
      ></Image>
    </>
  );
}
