export interface FooterNavGroup {
  title: string;
  items: { label: string; href: string }[];
}

export const FOOTER_ADDRESS =
  "7th Floor, Grovy Optiva Building, A-5, Block A, Sector 68, Noida, UP 201301";

export const FOOTER_GROUPS: FooterNavGroup[] = [
  {
    title: "About Us",
    items: [
      { label: "About Vserve Grp", href: "#about" },
      { label: "Leadership", href: "#leadership" },
      { label: "Achievements", href: "#achievements" },
    ],
  },
  {
    title: "Businesses",
    items: [
      { label: "Vserve Digital", href: "#digital" },
      { label: "Vserve Fincare", href: "#fincare" },
      { label: "Vserve Hiring", href: "#hiring" },
      { label: "Advaitam", href: "#advaitam" },
      { label: "Vserve Wealth", href: "#wealth" },
    ],
  },
  {
    title: "Investor",
    items: [
      { label: "Newsroom", href: "#insights" },
      { label: "Careers", href: "#careers" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
];
