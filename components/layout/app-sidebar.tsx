import {
  BookOpen,
  BookOpenCheck,
  CreditCard,
  ClipboardList,
  ClipboardCheck,
  FileUp,
  GraduationCap,
  House,
  ListChecks,
  Settings,
  Tags,
  Timer,
  UsersRound,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { getUserInitials } from "@/lib/user-initials";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { LogOutBtn } from "../ui/logOutBtn";
import { NavLink } from "./NavLinks";

type AppSidebarProps = {
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
  isAdmin: boolean;
  hasPreparationAccess: boolean;
};

const adminPages = [
  {
    href: "/account/admin/eleves",
    label: "Suivi des élèves",
    icon: UsersRound,
  },
  { href: "/account/admin/tarifs", label: "Tarifs", icon: Tags },
  { href: "/account/admin/lecons", label: "Édition des leçons", icon: BookOpen },
  // Séries d’entraînement composées à partir des questions déjà relues.
  {
    href: "/account/admin/series",
    label: "Séries d’exercices",
    icon: ClipboardCheck,
  },
  {
    href: "/account/admin/competences",
    label: "Compétences",
    icon: BookOpenCheck,
  },
  {
    href: "/account/admin/catalogue",
    label: "Catalogue pédagogique",
    icon: BookOpenCheck,
  },
  {
    href: "/account/admin/decouvertes",
    label: "Séries découvertes",
    icon: ClipboardCheck,
  },
  {
    href: "/account/admin/questions/import",
    label: "Import CSV et figures",
    icon: FileUp,
  },
] as const;

export function AppSidebar({ user, isAdmin, hasPreparationAccess }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="size-9">
            <AvatarFallback className="bg-[#f5f0e7] font-serif text-base font-semibold text-[#45121d]">
              {getUserInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              {user.name ?? "Utilisateur"}
            </p>
            <p className="truncate text-xs text-sidebar-foreground/55">
              {user.email ?? ""}
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="">
        <SidebarMenu className="px-3">
          {hasPreparationAccess ? <>
            <NavLink href="/account/home">
              <House aria-hidden="true" />
              <span>Accueil</span>
            </NavLink>
            <NavLink href="/account/programmes">
              <BookOpen aria-hidden="true" />
              <span>Mes programmes</span>
            </NavLink>
            <NavLink href="/account/lecons">
              <GraduationCap aria-hidden="true" />
              <span>Leçons</span>
            </NavLink>
            <NavLink href="/account/exercices">
              <ClipboardList aria-hidden="true" />
              <span>Exercices</span>
            </NavLink>
            <NavLink href="/account/tests">
              <Timer aria-hidden="true" />
              <span>Tests</span>
            </NavLink>
          </> : <NavLink href="/account">
            <House aria-hidden="true" />
            <span>Mon compte</span>
          </NavLink>}
          <NavLink href="/account/decouverte">
            <ListChecks aria-hidden="true" />
            <span>Mes résultats</span>
          </NavLink>
          <NavLink href="/account/abonnement">
            <CreditCard aria-hidden="true" />
            <span>Offres et accès</span>
          </NavLink>
          <NavLink href="/account/parametres">
            <Settings aria-hidden="true" />
            <span>Paramètres</span>
          </NavLink>
        </SidebarMenu>
        {isAdmin && (
          <>
            <SidebarSeparator className="my-3" />
            <SidebarGroup className="px-1 pt-0">
              <SidebarGroupLabel>Administration</SidebarGroupLabel>
              <SidebarMenu className="px-2">
                {adminPages.map(({ href, label, icon: Icon }) => (
                  <NavLink key={href} href={href}>
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        <LogOutBtn />
      </SidebarFooter>
    </Sidebar>
  );
}
