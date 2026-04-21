import imgSproutFullLogo1 from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";

export default function FullLogo() {
  return (
    <div className="relative size-full" data-name="Full Logo">
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center p-[10px] relative size-full">
          <div className="aspect-[3225/880] bg-center bg-cover bg-no-repeat shrink-0 w-full" data-name="sproutFullLogo 1" style={{ backgroundImage: `url('${imgSproutFullLogo1}')` }} />
        </div>
      </div>
    </div>
  );
}