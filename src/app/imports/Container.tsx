function Button() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-center justify-center px-3.5 py-2.5 relative rounded-[10px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-solid border-violet-600 inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12.677px] text-black text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">Create Template</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-center justify-center px-[13px] py-2.5 relative rounded-[10px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e6eaf3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[12.884px] text-black text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">Existing Templates</p>
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex gap-2.5 items-start justify-start relative size-full" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}