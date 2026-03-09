import img9Ed17A6D5E1D4F4A9F42A810C2B8Ae7C1105C1 from "figma:asset/934eeec3da8eee3ceb273c16897834ea45dcf737.png";
import { imgEllipse2 } from "./svg-eviza";

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Mask group">
      <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[20px_20px] ml-0 mt-0 relative row-1 size-[20px]" style={{ maskImage: `url('${imgEllipse2}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <circle cx="10" cy="10" fill="var(--fill-0, #282828)" id="Ellipse 2" r="10" />
        </svg>
      </div>
      <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-1px] mask-size-[20px_20px] ml-0 mt-px relative row-1 size-[19px]" data-name="9ED17A6D-5E1D-4F4A-9F42-A810C2B8AE7C_1_105_c 1" style={{ maskImage: `url('${imgEllipse2}')` }}>
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img9Ed17A6D5E1D4F4A9F42A810C2B8Ae7C1105C1} />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <MaskGroup />
      <p className="font-['Montserrat:Medium',sans-serif] h-[20px] leading-[22px] not-italic relative shrink-0 text-[15px] text-black w-[53px]">PARSA</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#1d1d1d] content-stretch flex items-center justify-center px-[16px] py-[8px] relative rounded-[10px] shrink-0">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-white whitespace-nowrap">My CV</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0">
      <p className="font-['Montserrat:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">Home</p>
      <p className="font-['Montserrat:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">Projects</p>
      <p className="font-['Montserrat:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black whitespace-nowrap">Contact</p>
      <Frame4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative">
      <Frame />
      <Frame3 />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between px-[220px] py-[30px] relative size-full">
      <div aria-hidden="true" className="absolute border-[#e9ebf0] border-b border-solid inset-0 pointer-events-none" />
      <Frame2 />
    </div>
  );
}