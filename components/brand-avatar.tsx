import Image from "next/image";

export function BrandAvatar() {
  return (
    <a className="brand-avatar" href="#top" aria-label="返回页面顶部">
      <Image
        src="/brand/onzenith-avatar-page20.png"
        alt="ONZENITH ON 头像标志"
        width={196}
        height={112}
        sizes="58px"
      />
    </a>
  );
}
