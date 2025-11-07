function Container() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a5568] text-[24px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">CMS</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start min-w-[76.47px] pb-px pt-0 px-0 relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333333] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Student Name</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#e53e3e] box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[13.3px] text-center text-nowrap text-white">
        <p className="leading-[normal] whitespace-pre">Logout</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[15.99px] items-center relative shrink-0" data-name="Container">
      <Container1 />
      <Button />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white relative shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[32px] py-[16px] relative w-full">
          <Container />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#4299e1] border-[0px_0px_3px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Dashboard</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="box-border content-stretch flex flex-col items-start min-w-[78.28px] px-0 py-[16px] relative self-stretch shrink-0" data-name="Item">
      <Link />
    </div>
  );
}

function Link1() {
  return (
    <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">My Courses</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start min-w-[85.36px] px-0 py-[16px] relative self-stretch shrink-0" data-name="Item">
      <Link1 />
    </div>
  );
}

function Link2() {
  return (
    <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Assignments</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="box-border content-stretch flex flex-col items-start min-w-[91.59px] px-0 py-[16px] relative self-stretch shrink-0" data-name="Item">
      <Link2 />
    </div>
  );
}

function Link3() {
  return (
    <div className="box-border content-stretch flex items-start pb-[19px] pt-0 px-0 relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Grades</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="box-border content-stretch flex flex-col items-start px-0 py-[16px] relative self-stretch shrink-0" data-name="Item">
      <Link3 />
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex gap-[32px] items-start left-[32px] right-[32px] top-0" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
    </div>
  );
}

function Nav() {
  return (
    <div className="bg-white h-[51px] relative shrink-0 w-full" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-slate-200 border-solid inset-0 pointer-events-none" />
      <List />
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[32px] w-full">
        <p className="leading-[normal]">Welcome back, Student Name!</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Section">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[32px] relative w-full">
          <Heading />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
        <p className="leading-[normal]">Overview</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
        <p className="leading-[normal]">5</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
        <p className="leading-[normal]">Enrolled Courses</p>
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]" data-name="Background+Shadow">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
        <p className="leading-[normal]">3</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
        <p className="leading-[normal]">Completed Courses</p>
      </div>
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]" data-name="Background+Shadow">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4299e1] text-[32px] text-center w-full">
        <p className="leading-[normal]">7</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center w-full">
        <p className="leading-[normal]">Pending Assignments</p>
      </div>
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[368px]" data-name="Background+Shadow">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundShadow />
      <BackgroundShadow1 />
      <BackgroundShadow2 />
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section">
      <Heading1 />
      <Container9 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
        <p className="leading-[normal]">My Courses</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#acacac] box-border content-stretch flex h-[100px] items-center justify-center pb-[32.5px] pt-[31.5px] px-0 relative shrink-0 w-full" data-name="Background">
      <div className="basis-0 flex flex-col font-['Arial:Narrow',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[32px] text-center text-white">
        <p className="leading-[normal]">📊</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[19.2px] w-full">
        <p className="leading-[normal]">Mathematics</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] w-full">
        <p className="leading-[normal]">Teacher Name</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Progress: 75%</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-slate-200 h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#4299e1] bottom-0 left-0 right-[25%] rounded-[4px] top-0" data-name="Background" />
    </div>
  );
}

function Container12() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Background1 />
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-[#4299e1] box-border content-stretch flex flex-col items-center min-w-[96.05px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
        <p className="leading-[normal] whitespace-pre">Continue</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="bg-slate-200 box-border content-stretch flex flex-col items-center min-w-[119.75px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">View Details</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="box-border content-stretch flex gap-[16px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
          <Heading2 />
          <Container10 />
          <Container12 />
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function BackgroundShadow3() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[362.66px]" data-name="Background+Shadow">
      <Background />
      <Container14 />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#acacac] box-border content-stretch flex h-[100px] items-center justify-center pb-[32.5px] pt-[31.5px] px-0 relative shrink-0 w-full" data-name="Background">
      <div className="basis-0 flex flex-col font-['Arial:Narrow',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[32px] text-center text-white">
        <p className="leading-[normal]">💻</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[19.2px] w-full">
        <p className="leading-[normal]">Computer Networks</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] w-full">
        <p className="leading-[normal]">Teacher Name</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Progress: 45%</p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-slate-200 h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#4299e1] bottom-0 left-0 right-[55%] rounded-[4px] top-0" data-name="Background" />
    </div>
  );
}

function Container17() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Background3 />
    </div>
  );
}

function Link6() {
  return (
    <div className="bg-[#4299e1] box-border content-stretch flex flex-col items-center min-w-[96.05px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
        <p className="leading-[normal] whitespace-pre">Continue</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="bg-slate-200 box-border content-stretch flex flex-col items-center min-w-[119.75px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">View Details</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="box-border content-stretch flex gap-[15.99px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Link6 />
      <Link7 />
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
          <Heading4 />
          <Container15 />
          <Container17 />
          <Container18 />
        </div>
      </div>
    </div>
  );
}

function BackgroundShadow4() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[362.67px]" data-name="Background+Shadow">
      <Background2 />
      <Container19 />
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#acacac] box-border content-stretch flex h-[100px] items-center justify-center pb-[32.5px] pt-[31.5px] px-0 relative shrink-0 w-full" data-name="Background">
      <div className="basis-0 flex flex-col font-['Arial:Narrow',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[32px] text-center text-white">
        <p className="leading-[normal]">🌐</p>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[19.2px] w-full">
        <p className="leading-[normal]">Front End Development</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] w-full">
        <p className="leading-[normal]">Teacher Name</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Progress: 20%</p>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-slate-200 h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#4299e1] bottom-0 left-0 right-[80%] rounded-[4px] top-0" data-name="Background" />
    </div>
  );
}

function Container22() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Container21 />
      <Background5 />
    </div>
  );
}

function Link8() {
  return (
    <div className="bg-[#4299e1] box-border content-stretch flex flex-col items-center min-w-[96.05px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white">
        <p className="leading-[normal] whitespace-pre">Continue</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="bg-slate-200 box-border content-stretch flex flex-col items-center min-w-[119.75px] px-[16px] py-[8px] relative rounded-[4px] self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[16px] text-center text-nowrap">
        <p className="leading-[normal] whitespace-pre">View Details</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="box-border content-stretch flex gap-[16px] items-start pb-0 pt-[8px] px-0 relative shrink-0 w-full" data-name="Container">
      <Link8 />
      <Link9 />
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
          <Heading5 />
          <Container20 />
          <Container22 />
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function BackgroundShadow5() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] self-stretch shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-[362.66px]" data-name="Background+Shadow">
      <Background4 />
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundShadow3 />
      <BackgroundShadow4 />
      <BackgroundShadow5 />
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section">
      <Heading3 />
      <Container25 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[24px] w-full">
        <p className="leading-[normal]">Recent Assignments</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[16px] w-full">
        <p className="leading-[normal]">Algebra Problem Set 5</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Mathematics</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f56565] text-[13.6px] w-full">
        <p className="leading-[normal]">Due: Tomorrow</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container26 />
      <Container27 />
      <Container28 />
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#fed7d7] box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c53030] text-[12.8px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Pending</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="box-border content-stretch flex items-center pb-[17px] pt-[16px] px-0 relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Container29 />
      <Background6 />
    </div>
  );
}

function Container30() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[16px] w-full">
        <p className="leading-[normal]">Subnetting Assignment 3</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Computer Networks</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f56565] text-[13.6px] w-full">
        <p className="leading-[normal]">Due: Friday</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container30 />
      <Container31 />
      <Container32 />
    </div>
  );
}

function Background7() {
  return (
    <div className="bg-[#fed7d7] box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c53030] text-[12.8px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Pending</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="box-border content-stretch flex items-center pb-[17px] pt-[16px] px-0 relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Container33 />
      <Background7 />
    </div>
  );
}

function Container34() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2d3748] text-[16px] w-full">
        <p className="leading-[normal]">Calculus Quiz 2</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#666666] text-[14.4px] w-full">
        <p className="leading-[normal]">Mathematics</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f56565] text-[13.6px] w-full">
        <p className="leading-[normal]">Grade: 85/100</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Container">
      <Container34 />
      <Container35 />
      <Container36 />
    </div>
  );
}

function Background8() {
  return (
    <div className="bg-[#bee3f8] box-border content-stretch flex flex-col items-start px-[12px] py-[4px] relative rounded-[20px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Arial:Narrow',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#2c5282] text-[12.8px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">Graded</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="box-border content-stretch flex items-center px-0 py-[16px] relative shrink-0 w-full" data-name="Item">
      <Container37 />
      <Background8 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="List">
      <Item4 />
      <Item5 />
      <Item6 />
    </div>
  );
}

function Section3() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] shrink-0 w-full" data-name="Section">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
          <Heading6 />
          <List1 />
        </div>
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[32px] items-start max-w-[1200px] pb-0 pt-[32px] px-[32px] relative shrink-0 w-[1200px]" data-name="Main">
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="box-border content-stretch flex flex-col items-center pb-[32px] pt-0 px-0 relative size-full" data-name="Frame" style={{ backgroundImage: "linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Header />
      <Nav />
      <Main />
    </div>
  );
}