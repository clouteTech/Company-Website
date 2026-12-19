// The photo on each face of the About page's pyramid, one per service page (components/cube-gallery.tsx).
// To change a picture, edit content/images.json or use the online editor (docs/IMAGES.md).
import type { StaticImageData } from "next/image";
import { siteImages } from "@/lib/images";

const pyramidNetworkingAndInfrastructure = siteImages.aboutServiceCube.pyramidNetworkingAndInfrastructure;
const pyramidSoftwareDevelopmentServices = siteImages.aboutServiceCube.pyramidSoftwareDevelopmentServices;
const pyramidItSupportAndHelpdesk = siteImages.aboutServiceCube.pyramidItSupportAndHelpdesk;
const pyramidManagedItServices = siteImages.aboutServiceCube.pyramidManagedItServices;
const pyramidCybersecurityServices = siteImages.aboutServiceCube.pyramidCybersecurityServices;
const pyramidCloudServices = siteImages.aboutServiceCube.pyramidCloudServices;
const pyramidDigitalMarketingServices = siteImages.aboutServiceCube.pyramidDigitalMarketingServices;
const pyramidRecruitment = siteImages.aboutServiceCube.pyramidRecruitment;

export const pyramidImages: Record<string, StaticImageData> = {
  "/networking-and-infrastructure": pyramidNetworkingAndInfrastructure,
  "/software-development-services": pyramidSoftwareDevelopmentServices,
  "/it-support-and-helpdesk": pyramidItSupportAndHelpdesk,
  "/managed-it-services": pyramidManagedItServices,
  "/cybersecurity-services": pyramidCybersecurityServices,
  "/cloud-services": pyramidCloudServices,
  "/digital-marketing-services": pyramidDigitalMarketingServices,
  "/recruitment": pyramidRecruitment,
};
