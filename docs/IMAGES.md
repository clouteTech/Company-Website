# Website picture maathuvathu (Changing pictures)

## Editor open panna
1. https://app.pagescms.org open pannunga; unga email-ku vandha invite link-la login pannunga (GitHub account vendaam).
2. `Company-Website` project-a select pannunga, branch: `sakthi_dev`.

## Page picture maathuvathu
1. Idadhu pakkam **Page pictures** click pannunga.
2. Page-a thedunga (Home, About Us, Contact, Products ...).
3. Maathanum-nu irukkira picture-a remove pannittu, pudhu picture upload panni select pannunga.
4. **Save** click pannunga. Website pudhusa build aana apparam maarum.

| List-la irukkira peyar | Website-la enga |
| --- | --- |
| Home, About Us, Contact, Products, Recruitment, Technology | Andha page-la irukkira photos |
| Leadership Photos | About Us page leaders |
| About Service Cube | About Us page-la suththura service cube |
| Blog List / Blog Article | Blogs page / oru blog ulla irukkira banner |
| Service Pages | Ovvoru service page photo |
| Service Cards | Menu, cards-la varra service photo |
| Services Menu | Header "Services" menu-la maari maari varra photos |
| Client Logos | "Trusted by" logos |

Blog post picture: **Blog posts and pictures** > Posts > andha post > Image.

## Tips
- JPG / PNG / WebP use pannunga. Photo width 1600–2000px, size 500 KB-kulla irundha nalladhu.
- Pazhaya picture maadhiriye adhe shape (landscape / square) use pannunga.
- Sila photos inoru photo-oda fade aagum. Neenga pudhu picture select panna, unga picture mattum thaan theriyum.
- Home video, laptop animation photo, company logo inga illa; developer kitta sollunga.

## Developer setup (oru thadava mattum)
1. `.pages.yml`, `content/images.json` GitHub-la push pannunga.
2. https://app.pagescms.org-la GitHub-la login panni, Pages CMS GitHub App-a indha repo-ku install pannunga.
3. **Collaborators** > **Invite collaborator** > marketing user email.
4. Hosting `sakthi_dev` push aana udane build panra maadhiri irukkanum; illana Save pannadhu live-ku varaadhu.

`lib/image-library.ts` automatic-a generate aagum (`next dev` / `next build` start aagumbodhu); kaiyaala edit pannaadheenga.
Dev server ooditu irukkumbodhu pudhu file potta, restart pannunga.
