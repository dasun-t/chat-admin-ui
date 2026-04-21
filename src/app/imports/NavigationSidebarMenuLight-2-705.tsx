import svgPaths from "./svg-e89w75u7lj";
import imgSproutFullLogo1 from "figma:asset/e33702a7b6caf599c9d496f5685cde1eaed5fc9b.png";
import { imgGroup } from "./svg-f2hr6";

function FullLogo() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 h-[42px] items-center justify-center px-2.5 py-0 relative shrink-0 w-[153px]" data-name="Full Logo">
      <div className="aspect-[3225/880] bg-center bg-cover bg-no-repeat shrink-0 w-full" data-name="sproutFullLogo 1" style={{ backgroundImage: `url('${imgSproutFullLogo1}')` }} />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Group">
          <path d={svgPaths.pacf5f00} fill="var(--fill-0, #475569)" id="Vector" />
          <path d={svgPaths.p140b2600} fill="var(--fill-0, #475569)" id="Vector_2" />
          <path d={svgPaths.p2bbb4c80} fill="var(--fill-0, #475569)" id="Vector_3" />
          <path d={svgPaths.p15707b00} fill="var(--fill-0, #475569)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function DashboardNavIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="Dashboard nav icon">
      <Layer1 />
    </div>
  );
}

function NavItem() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <DashboardNavIcon />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Dashboard</p>
      </div>
    </div>
  );
}

function MyPersonaNavbarIcon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="myPersonaNavbarIcon 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Layer 1">
          <path clipRule="evenodd" d={svgPaths.p2fa2ee00} fill="var(--fill-0, #475569)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function NavItem1() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <MyPersonaNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">My Chatbots</p>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0.02%_65.65%_35.37%_0.06%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
        <g id="Group">
          <path d={svgPaths.pa17a880} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <g id="Vector_2">
            <mask fill="white" id="path-2-inside-1_2_829">
              <path d={svgPaths.p30ac8f0} />
            </mask>
            <path d={svgPaths.p30ac8f0} fill="var(--fill-0, #006489)" />
            <path d={svgPaths.p3458f680} fill="var(--stroke-0, #475569)" mask="url(#path-2-inside-1_2_829)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-0 left-[32.84%] right-[32.91%] top-[0.94%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 18">
        <g id="Group">
          <path d={svgPaths.p289d1400} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <g id="Vector_2">
            <mask fill="white" id="path-2-inside-1_2_839">
              <path d={svgPaths.p74dd500} />
            </mask>
            <path d={svgPaths.p74dd500} fill="var(--fill-0, #006489)" />
            <path d={svgPaths.p24918300} fill="var(--stroke-0, #475569)" mask="url(#path-2-inside-1_2_839)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute bottom-0 left-[65.68%] right-0 top-[35.39%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 12">
        <g id="Group">
          <path d={svgPaths.p2f11c480} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <g id="Vector_2">
            <mask fill="white" id="path-2-inside-1_2_806">
              <path d={svgPaths.p18d8bb80} />
            </mask>
            <path d={svgPaths.p18d8bb80} fill="var(--fill-0, #006489)" />
            <path d={svgPaths.p2c0aa600} fill="var(--stroke-0, #475569)" mask="url(#path-2-inside-1_2_806)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute bottom-0 contents left-[0.06%] right-0 top-[0.02%]" data-name="Group">
      <Group1 />
      <Group2 />
      <Group3 />
    </div>
  );
}

function Layer3() {
  return (
    <div className="absolute bottom-0 contents left-[0.06%] right-0 top-[0.02%]" data-name="Layer 1">
      <Group4 />
    </div>
  );
}

function IntergrationNavbarIcon1() {
  return (
    <div className="h-[18px] overflow-clip relative shrink-0 w-[19px]" data-name="intergrationNavbarIcon 1">
      <Layer3 />
    </div>
  );
}

function NavItem2() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <IntergrationNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">{`Test & Intergration`}</p>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[8.94%_8.66%]" data-name="Group">
      <div className="absolute inset-[-3.2%_-3.18%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <g id="Group">
            <path d={svgPaths.p2b9bcf70} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.pe6f00} fill="var(--fill-0, #006489)" id="Vector_2" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p6d43480} fill="var(--fill-0, #006489)" id="Vector_3" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p27f44900} fill="var(--fill-0, #006489)" id="Vector_4" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p1e661600} fill="var(--fill-0, #006489)" id="Vector_5" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p302ef000} fill="var(--fill-0, #006489)" id="Vector_6" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p21458d00} fill="var(--fill-0, #006489)" id="Vector_7" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p22ab26f0} fill="var(--fill-0, #006489)" id="Vector_8" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p178bcf00} fill="var(--fill-0, #006489)" id="Vector_9" stroke="var(--stroke-0, #475569)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SvgRepoIconCarrier() {
  return (
    <div className="absolute contents inset-[8.94%_8.66%]" data-name="SVGRepo_iconCarrier">
      <Group5 />
    </div>
  );
}

function CampaignManagerNavbarIcon2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="campaignManagerNavbarIcon 2">
      <SvgRepoIconCarrier />
    </div>
  );
}

function NavItem3() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <CampaignManagerNavbarIcon2 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Broadcaster</p>
      </div>
    </div>
  );
}

function Layer4() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Group">
          <path d={svgPaths.p3e735580} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p1c5cf080} fill="var(--fill-0, #006489)" id="Vector_2" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.pe417200} fill="var(--fill-0, #006489)" id="Vector_3" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p24c8a390} fill="var(--fill-0, #006489)" id="Vector_4" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.pcdf4c00} fill="var(--fill-0, #006489)" id="Vector_5" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p39cc3200} fill="var(--fill-0, #006489)" id="Vector_6" stroke="var(--stroke-0, #475569)" />
        </g>
      </svg>
    </div>
  );
}

function ContactNavbarIcon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="contactNavbarIcon 1">
      <Layer4 />
    </div>
  );
}

function NavItem4() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <ContactNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">{`Contacts & Leads`}</p>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute bottom-[-0.03%] left-0 right-0 top-0" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Group">
          <path d={svgPaths.p6f13a00} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <g id="Group_2">
            <path d={svgPaths.p36d90e80} fill="var(--fill-0, #006489)" id="Vector_2" stroke="var(--stroke-0, #475569)" />
            <path d={svgPaths.p393a6a80} fill="var(--fill-0, #006489)" id="Vector_3" stroke="var(--stroke-0, #475569)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Layer5() {
  return (
    <div className="absolute bottom-[-0.03%] contents left-0 right-0 top-0" data-name="Layer 1">
      <Group8 />
    </div>
  );
}

function ChatNavbarIcon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="chatNavbarIcon 1">
      <Layer5 />
    </div>
  );
}

function NavItem5() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <ChatNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Convaersations</p>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[5.56%_5.66%_6.07%_5.55%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.055px_-1.193px] mask-size-[19px_21.478px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 19">
        <g id="Group">
          <path d={svgPaths.p38f9d900} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p1c402c00} fill="var(--fill-0, #006489)" id="Vector_2" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p327445f0} fill="var(--fill-0, #006489)" id="Vector_3" stroke="var(--stroke-0, #475569)" />
          <g id="Vector_4">
            <mask fill="white" id="path-4-inside-1_2_810">
              <path d={svgPaths.p6ffe300} />
            </mask>
            <path d={svgPaths.p6ffe300} fill="var(--fill-0, #006489)" />
            <path d={svgPaths.p1cc55a00} fill="var(--stroke-0, #475569)" mask="url(#path-4-inside-1_2_810)" />
          </g>
          <path d={svgPaths.pad97e00} fill="var(--fill-0, #006489)" id="Vector_5" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p3fac5f00} fill="var(--fill-0, #006489)" id="Vector_6" stroke="var(--stroke-0, #475569)" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group9 />
    </div>
  );
}

function InquiresNavbarIcon1() {
  return (
    <div className="h-[21.478px] overflow-clip relative shrink-0 w-[19px]" data-name="inquiresNavbarIcon 1">
      <ClipPathGroup />
    </div>
  );
}

function NavItem6() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <InquiresNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Inquiries</p>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute bottom-0 left-0 right-[-0.03%] top-[0.03%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Group">
          <path d={svgPaths.p2caeea00} fill="var(--fill-0, #006489)" id="Vector" stroke="var(--stroke-0, #475569)" />
          <path d={svgPaths.p3e786c10} fill="var(--fill-0, #006489)" id="Vector_2" stroke="var(--stroke-0, #475569)" />
        </g>
      </svg>
    </div>
  );
}

function Edit() {
  return (
    <div className="absolute bottom-0 contents left-0 right-[-0.03%] top-[0.03%]" data-name="edit">
      <Group10 />
    </div>
  );
}

function Complete() {
  return (
    <div className="absolute bottom-0 contents left-0 right-[-0.03%] top-[0.03%]" data-name="Complete">
      <Edit />
    </div>
  );
}

function Layer6() {
  return (
    <div className="absolute bottom-0 contents left-0 right-[-0.03%] top-[0.03%]" data-name="Layer 1">
      <Complete />
    </div>
  );
}

function CustomizeNavbarIcon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="customizeNavbarIcon 1">
      <Layer6 />
    </div>
  );
}

function NavItem7() {
  return (
    <div className="box-border content-stretch flex gap-[18px] items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <CustomizeNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Customize</p>
      </div>
    </div>
  );
}

function NavBarPages() {
  return (
    <div className="content-stretch flex flex-col gap-10 items-start justify-center relative shrink-0" data-name="Nav bar / Pages">
      <NavItem />
      <NavItem1 />
      <NavItem2 />
      <NavItem3 />
      <NavItem4 />
      <NavItem5 />
      <NavItem6 />
      <NavItem7 />
    </div>
  );
}

function Layer7() {
  return (
    <div className="absolute bottom-[-0.06%] left-[-0.03%] right-[-0.03%] top-0" data-name="Layer 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Layer 1">
          <path clipRule="evenodd" d={svgPaths.p144ae480} fill="var(--fill-0, #475569)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SettingsNavbarIcon1() {
  return (
    <div className="relative shrink-0 size-[19px]" data-name="settingsNavbarIcon 1">
      <Layer7 />
    </div>
  );
}

function NavItem8() {
  return (
    <div className="box-border content-stretch flex gap-[18px] h-8 items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <SettingsNavbarIcon1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Settings</p>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute bottom-0 left-0 right-[-0.03%] top-0" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Group">
          <path d={svgPaths.p20936e80} fill="var(--fill-0, #475569)" id="Vector" />
          <path d={svgPaths.p3f13d00} fill="var(--fill-0, #475569)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function LogoutSvgrepoCom1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[19px]" data-name="logout-svgrepo-com 1">
      <Group11 />
    </div>
  );
}

function NavItem9() {
  return (
    <div className="box-border content-stretch flex gap-[18px] h-8 items-center justify-start px-[18px] py-2.5 relative rounded-[8px] shrink-0 w-[195px]" data-name="Nav Item">
      <LogoutSvgrepoCom1 />
      <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[15px] text-nowrap text-slate-600">
        <p className="leading-[normal] whitespace-pre">Logout</p>
      </div>
    </div>
  );
}

function ControlMenus() {
  return (
    <div className="content-stretch flex flex-col gap-10 items-start justify-start relative shrink-0" data-name="Control menus">
      <NavItem8 />
      <NavItem9 />
    </div>
  );
}

function NavMenus() {
  return (
    <div className="content-stretch flex flex-col gap-10 items-center justify-center relative shrink-0" data-name="Nav Menus">
      <NavBarPages />
      <div className="h-px relative shrink-0 w-60" data-name="Divider">
        <div className="absolute inset-[20%_0.08%]" style={{ "--fill-0": "rgba(226, 232, 240, 1)", "--stroke-0": "rgba(226, 232, 240, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 240 1">
            <g id="Divider">
              <path clipRule="evenodd" d="M0.5 0.5H239.5Z" fill="var(--fill-0, #E2E8F0)" fillRule="evenodd" />
              <path d="M0.5 0.5H239.5" stroke="var(--stroke-0, #E2E8F0)" strokeLinecap="square" strokeWidth="0.6" />
            </g>
          </svg>
        </div>
      </div>
      <ControlMenus />
    </div>
  );
}

export default function NavigationSidebarMenuLight() {
  return (
    <div className="bg-[#ffffff] relative size-full" data-name="Navigation / Sidebar Menu / Light">
      <div className="box-border content-stretch flex flex-col gap-[50px] items-center justify-start pb-0 pt-[30px] px-0 relative size-full">
        <FullLogo />
        <NavMenus />
      </div>
      <div aria-hidden="true" className="absolute border border-slate-200 border-solid inset-0 pointer-events-none" />
    </div>
  );
}