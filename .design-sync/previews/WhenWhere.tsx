import { WhenWhere } from "bloomify";


// Section content fades in on scroll; a static preview should show the finished state.
const settle = <style>{`[style*="opacity: 0"]{opacity:1 !important;transform:none !important}`}</style>;

export const Default = () => (
  <>
    {settle}
    <WhenWhere />
  </>
);
