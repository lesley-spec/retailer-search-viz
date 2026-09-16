import imgBrandProfilePicture from "./7582cfd7dca9a384cd94bd5dbf01449baba1c8d7.png";
import imgBrandProfilePicture1 from "./28392af648c9119a3a661cc089686bb4ab5b9df5.png";
import imgBrandProfilePicture2 from "./67ebe0da87e1da7484e3d8089b50b34a7112d635.png";
import imgImage1 from "./090037047b47fcf269ea477dca5c009bdd760a12.png";
import imgBrandProfilePicture3 from "./05ab10512292e03072fa57155ce0bc63883f34e0.png";
import imgImage5 from "./6ef01cbee4c44edf37abf6760baba6bb8412e78d.png";

function Label() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Label">
      <p className="font-['Mulish:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#2d3e50] text-[13px] whitespace-nowrap">Brand</p>
    </div>
  );
}

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white col-1 ml-0 mt-0 relative rounded-[9999px] row-1 size-[30px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgBrandProfilePicture} />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white col-1 ml-0 mt-0 relative rounded-[9999px] row-1 size-[30px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-white inset-0" />
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[88.82%] left-[14.39%] max-w-none top-[4.43%] w-[71.21%]" src={imgBrandProfilePicture1} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group1 />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white col-1 ml-0 mt-0 relative rounded-[9999px] row-1 size-[30px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-white inset-0" />
              <div className="absolute inset-0 overflow-hidden">
                <img alt="" className="absolute h-[70.8%] left-[-12.1%] max-w-none top-[14.6%] w-[125.99%]" src={imgBrandProfilePicture2} />
              </div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-white h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group2 />
        </div>
      </div>
    </div>
  );
}

function BrandProfilePicture() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
      <div className="absolute inset-[37.5%_3.13%]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage1} />
      </div>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBrandProfilePicture3} />
    </div>
  );
}

function SquareBrandAvatar() {
  return (
    <div className="absolute bg-[#ffbd2e] content-stretch flex inset-[12.5%] items-center overflow-clip rounded-[8px]" data-name="Square Brand Avatar">
      <BrandProfilePicture />
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white col-1 ml-0 mt-0 relative rounded-[9999px] row-1 size-[30px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
            <SquareBrandAvatar />
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-white h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group3 />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="bg-white col-1 ml-0 mt-0 relative rounded-[9999px] row-1 size-[30px]" data-name="Square Brand Avatar">
        <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
          <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="Brand Profile Picture">
            <div className="-translate-y-1/2 absolute aspect-[960/121] left-[13.13%] right-[11.88%] top-1/2" data-name="image 5">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage5} />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#eaebed] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-white h-[50px] min-w-[60px] relative shrink-0 w-full" data-name="Table Cell">
      <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center min-w-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[24px] py-[6px] relative size-full">
          <Group4 />
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[53.788px]" data-name="Column">
      <div className="bg-[#f6f8fa] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label />
          </div>
        </div>
      </div>
      <div className="bg-[#f6f8fa] content-stretch flex h-[50px] items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
    </div>
  );
}

function Label1() {
  return <div className="content-stretch flex gap-[4px] h-[16px] items-center shrink-0 w-[75px]" data-name="Label" />;
}

function Column1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[60px] top-0 w-[115px]" data-name="Column">
      <div className="bg-[#f6f8fa] h-[64px] min-w-[60px] relative shrink-0 w-full" data-name="Heading">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-col justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[4px] items-start justify-center min-w-[inherit] p-[24px] relative size-full">
            <Label1 />
          </div>
        </div>
      </div>
      <div className="bg-[#f6f8fa] content-stretch flex h-[50px] items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <div className="bg-white content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] h-[18px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1d66de] text-[0px]">
          <p className="decoration-solid leading-[normal] text-[#25282f] text-[13px] underline">Adidas</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] h-[18px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1d66de] text-[0px]">
          <p className="decoration-solid leading-[normal] text-[#25282f] text-[13px] underline">Calvin Klein</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] h-[18px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1d66de] text-[0px]">
          <p className="decoration-solid leading-[normal] text-[#25282f] text-[13px] underline">Levi’s</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] h-[18px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1d66de] text-[0px]">
          <p className="decoration-solid leading-[normal] text-[#25282f] text-[13px] underline">Target</p>
        </div>
      </div>
      <div className="bg-white content-stretch flex items-center min-w-[60px] py-[16px] relative shrink-0 w-full" data-name="Table Cell">
        <div aria-hidden="true" className="absolute border-[#eaebed] border-b border-solid inset-0 pointer-events-none" />
        <div className="flex flex-[1_0_0] flex-col font-['Sarabun:SemiBold',sans-serif] h-[18px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1d66de] text-[0px]">
          <p className="decoration-solid leading-[normal] text-[#25282f] text-[13px] underline">Nordstrom</p>
        </div>
      </div>
    </div>
  );
}

export default function Group5() {
  return (
    <div className="relative size-full">
      <Column />
      <Column1 />
    </div>
  );
}