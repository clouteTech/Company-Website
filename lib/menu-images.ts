// Photos that fade through each service tile in the header's Services menu (components/site-header.tsx).
// To change a picture, edit content/images.json or use the online editor (docs/IMAGES.md).
import type { StaticImageData } from "next/image";
import { siteImages } from "@/lib/images";

const networkingAndInfrastructure1 = siteImages.servicesMenu.networkingAndInfrastructure1;
const networkingAndInfrastructure2 = siteImages.servicesMenu.networkingAndInfrastructure2;
const networkingAndInfrastructure3 = siteImages.servicesMenu.networkingAndInfrastructure3;
const networkingAndInfrastructure4 = siteImages.servicesMenu.networkingAndInfrastructure4;
const softwareDevelopmentServices1 = siteImages.servicesMenu.softwareDevelopmentServices1;
const softwareDevelopmentServices2 = siteImages.servicesMenu.softwareDevelopmentServices2;
const softwareDevelopmentServices3 = siteImages.servicesMenu.softwareDevelopmentServices3;
const softwareDevelopmentServices4 = siteImages.servicesMenu.softwareDevelopmentServices4;
const itSupportAndHelpdesk1 = siteImages.servicesMenu.itSupportAndHelpdesk1;
const itSupportAndHelpdesk2 = siteImages.servicesMenu.itSupportAndHelpdesk2;
const itSupportAndHelpdesk3 = siteImages.servicesMenu.itSupportAndHelpdesk3;
const itSupportAndHelpdesk4 = siteImages.servicesMenu.itSupportAndHelpdesk4;
const managedItServices1 = siteImages.servicesMenu.managedItServices1;
const managedItServices2 = siteImages.servicesMenu.managedItServices2;
const managedItServices3 = siteImages.servicesMenu.managedItServices3;
const managedItServices4 = siteImages.servicesMenu.managedItServices4;
const cybersecurityServices1 = siteImages.servicesMenu.cybersecurityServices1;
const cybersecurityServices2 = siteImages.servicesMenu.cybersecurityServices2;
const cybersecurityServices3 = siteImages.servicesMenu.cybersecurityServices3;
const cybersecurityServices4 = siteImages.servicesMenu.cybersecurityServices4;
const cloudServices1 = siteImages.servicesMenu.cloudServices1;
const cloudServices2 = siteImages.servicesMenu.cloudServices2;
const cloudServices3 = siteImages.servicesMenu.cloudServices3;
const cloudServices4 = siteImages.servicesMenu.cloudServices4;
const digitalMarketingServices1 = siteImages.servicesMenu.digitalMarketingServices1;
const digitalMarketingServices2 = siteImages.servicesMenu.digitalMarketingServices2;
const digitalMarketingServices3 = siteImages.servicesMenu.digitalMarketingServices3;
const digitalMarketingServices4 = siteImages.servicesMenu.digitalMarketingServices4;
const recruitment1 = siteImages.servicesMenu.recruitment1;
const recruitment2 = siteImages.servicesMenu.recruitment2;
const recruitment3 = siteImages.servicesMenu.recruitment3;
const recruitment4 = siteImages.servicesMenu.recruitment4;

export const menuImages: Record<string, StaticImageData[]> = {
  "/networking-and-infrastructure": [networkingAndInfrastructure1, networkingAndInfrastructure2, networkingAndInfrastructure3, networkingAndInfrastructure4],
  "/software-development-services": [softwareDevelopmentServices1, softwareDevelopmentServices2, softwareDevelopmentServices3, softwareDevelopmentServices4],
  "/it-support-and-helpdesk": [itSupportAndHelpdesk1, itSupportAndHelpdesk2, itSupportAndHelpdesk3, itSupportAndHelpdesk4],
  "/managed-it-services": [managedItServices1, managedItServices2, managedItServices3, managedItServices4],
  "/cybersecurity-services": [cybersecurityServices1, cybersecurityServices2, cybersecurityServices3, cybersecurityServices4],
  "/cloud-services": [cloudServices1, cloudServices2, cloudServices3, cloudServices4],
  "/digital-marketing-services": [digitalMarketingServices1, digitalMarketingServices2, digitalMarketingServices3, digitalMarketingServices4],
  "/recruitment": [recruitment1, recruitment2, recruitment3, recruitment4],
};
