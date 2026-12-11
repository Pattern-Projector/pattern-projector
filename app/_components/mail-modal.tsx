import { useTranslations } from "next-intl";
import Modal from "./modal/modal";
import { ModalTitle } from "./modal/modal-title";
import { ModalActions } from "./modal/modal-actions";
import { Button } from "./buttons/button";
import { Dispatch, SetStateAction } from "react";
import { ModalText } from "./modal/modal-text";
import ModalContent from "./modal/modal-content";
import { Link } from "navigation";
import { ButtonStyle } from "./theme/styles";
import { ModalList } from "./modal/modal-list";

export default function MailModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const t = useTranslations("Mail");
  const g = useTranslations("General");
  const linkClass =
    "font-medium text-purple-600 dark:text-purple-500 hover:underline";

  return (
    <>
      <Modal open={open}>
        <ModalTitle>{t("title")}</ModalTitle>
        <ModalContent>
          <ModalText>
            Hi sewing friends, it’s Courtney! Since April I’ve been rebuilding
            Pattern Projector from scratch, and the alpha is ready for you to
            try.
          </ModalText>

          <ModalText>
            It started when a community member showed me some amazing features
            they’d built, and I couldn’t fit them into the old code no matter
            how hard I tried. So I started over. The version you’re using now
            isn’t going anywhere, so there’s no pressure to switch.
          </ModalText>

          <ModalText>Here’s where to find the new one:</ModalText>
          <ModalList>
            <li>
              <Link
                className={linkClass}
                href="https://app.patternprojector.com"
              >
                Web app
              </Link>
            </li>
            <li>
              <Link
                className={linkClass}
                href="https://testflight.apple.com/join/pJ4UQvfn"
              >
                iPhone and iPad on TestFlight
              </Link>
            </li>
            <li>
              <Link
                className={linkClass}
                href="https://groups.google.com/g/pattern-projector-android-testers"
              >
                Android testers group
              </Link>{" "}
              (join to get access, and the download instructions are inside)
            </li>
          </ModalList>

          <ModalText>A few things I’m most excited about:</ModalText>
          <ModalList>
            <ul className="list-disc list-inside">
              <li>Auto stitch, to put multi-page PDFs together for you</li>
              <li>
                Auto layout, to find your pieces and place them on your fabric
                so you can see how much you need
              </li>
              <li>
                Alterations like slash and spread, lengthening, and bust
                adjustments
              </li>
            </ul>
          </ModalList>

          <ModalText>
            There’s plenty more, like turning a photo of a paper pattern into a
            clean digital file, overlaying patterns, mirroring along the fold, a
            pen tool, and extending your display for your projector’s full
            resolution. My{" "}
            <Link
              className={linkClass}
              href="https://www.youtube.com/watch?v=ZDnQa2_D1-4"
            >
              YouTube tutorial
            </Link>{" "}
            covers it all. It’s a bit rambly, so I put the important parts
            first. If you only project and don’t edit, the first 10 minutes is
            plenty.
          </ModalText>

          <ModalText>
            It’s still an alpha, so please double-check the scale of your
            pattern and don’t cut into your good fabric yet. If you’re brand new
            to projector sewing, this version is the best place to start.
          </ModalText>

          <ModalText>
            If something breaks, please tell me! You can email{" "}
            <Link
              className={linkClass}
              href="mailto:courtney@patternprojector.com"
            >
              courtney@patternprojector.com
            </Link>{" "}
            or post in the{" "}
            <Link
              className={linkClass}
              href="https://www.facebook.com/groups/ProjectorsForSewing"
            >
              Projectors for Sewing Facebook group
            </Link>
            .
          </ModalText>

          <ModalText>
            Pattern Projector is free and open source, and always will be. If
            it’s helped you and you’d like to chip in, you can:
          </ModalText>
          <ModalList>
            <li>
              <Link
                className={linkClass}
                href="https://www.paypal.com/donate/?hosted_button_id=LF949PXS4RGYS"
              >
                Donating via PayPal
              </Link>
            </li>
            <li>
              <Link
                className={linkClass}
                href="https://buymeacoffee.com/patternprojector"
              >
                Buying me a coffee
              </Link>
            </li>
          </ModalList>
        </ModalContent>

        <ModalActions>
          <Button onClick={() => setOpen(false)}>{g("close")}</Button>
          <Button
            style={ButtonStyle.FILLED}
            href="https://buymeacoffee.com/patternprojector"
          >
            {t("donate")}
          </Button>
        </ModalActions>
      </Modal>
    </>
  );
}
