import { useRef, useState } from "react"
import { DonateDialog } from "@/components/donate-dialog"
import { GuideSheet } from "@/components/guide/guide-sheet"
import { HeaderButtons } from "@/components/header-buttons"
import { HeaderMenu } from "@/components/header-menu"
import { useMediaQuery } from "@/hooks/use-media-query"

export function HeaderActions() {
  const [guideOpen, setGuideOpen] = useState(false)
  const [donateOpen, setDonateOpen] = useState(false)
  const isDesktop = useMediaQuery("(min-width: 860px)")
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const openGuide = () => setGuideOpen(true)
  const openDonate = () => setDonateOpen(true)
  return (
    <div className="col-start-2 row-start-1 flex gap-1 justify-self-end print:hidden min-[860px]:col-start-3 min-[860px]:row-span-2 min-[860px]:row-start-1">
      {isDesktop ? (
        <HeaderButtons onOpenGuide={openGuide} onOpenDonate={openDonate} />
      ) : (
        <HeaderMenu
          buttonRef={menuButtonRef}
          onOpenGuide={openGuide}
          onOpenDonate={openDonate}
        />
      )}
      {/* Rendered outside the layout switch: printing can switch the layout, which must not close the guide. */}
      <GuideSheet open={guideOpen} onOpenChange={setGuideOpen} finalFocus={menuButtonRef} />
      <DonateDialog open={donateOpen} onOpenChange={setDonateOpen} finalFocus={menuButtonRef} />
    </div>
  )
}
