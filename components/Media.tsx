import Image from "next/image";
import type { Img } from "@/content/site";

type Props = {
  image: Img;
  sizes: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  /** Extra room for parallax: the image is drawn taller than its frame. */
  bleed?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

/** A framed photograph on a stone well. Frames set their own size; the image covers it. */
export function Media({ image, sizes, className, imgClassName, eager, bleed, ...rest }: Props) {
  const remote = image.src.startsWith("http");
  return (
    <div className={`media ${className ?? ""}`} {...rest}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        unoptimized={remote}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className={`object-cover ${bleed ? "top-[-8%]! h-[116%]!" : ""} ${imgClassName ?? ""}`}
        data-img
      />
    </div>
  );
}
