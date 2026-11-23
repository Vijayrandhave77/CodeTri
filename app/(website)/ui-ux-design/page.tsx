import { Metadata } from "next";
import UiUxDesignPage, { metadata as originalMetadata } from "../logo-&-graphic-design/page";

export const metadata: Metadata = {
  ...originalMetadata,
  alternates: {
    canonical: "/ui-ux-design",
  },
};

export default UiUxDesignPage;
