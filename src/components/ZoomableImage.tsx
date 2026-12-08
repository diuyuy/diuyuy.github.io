import { useRef, type ComponentPropsWithoutRef } from "react";

type ZoomableImageProps = ComponentPropsWithoutRef<"img">;

/**
 * 클릭 시 네이티브 <dialog>로 확대 오버레이를 띄우는 MDX 이미지
 * - ESC / 오버레이 클릭으로 닫힘
 * - 스크롤 잠금, 페이드 애니메이션은 index.css의 .image-zoom-dialog 참고
 */
export default function ZoomableImage({
  className = "",
  alt = "",
  ...props
}: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <img
        {...props}
        alt={alt}
        className={`cursor-zoom-in ${className}`}
        onClick={open}
      />
      <dialog
        ref={dialogRef}
        aria-label={alt ? `${alt} 확대 보기` : "이미지 확대 보기"}
        onClick={close}
        className="image-zoom-dialog not-prose m-auto max-h-none max-w-none cursor-zoom-out border-0 bg-transparent p-0 backdrop:bg-black/85"
      >
        <img
          src={props.src}
          alt={alt}
          className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain"
        />
      </dialog>
    </>
  );
}
