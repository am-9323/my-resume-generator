import {
  AwardIcon,
  BriefcaseBusinessIcon,
  Building2Icon,
  FileDownIcon,
  GraduationCapIcon,
  type LucideIcon,
  PenLineIcon,
  UserRoundIcon,
} from 'lucide-react';

type NavigationItem = {
  path: string;
  label: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  { path: '/basic-info', label: '基本情報', icon: UserRoundIcon },
  { path: '/education', label: '学歴', icon: GraduationCapIcon },
  { path: '/career', label: '職務経歴', icon: BriefcaseBusinessIcon },
  { path: '/licenses', label: '免許・資格', icon: AwardIcon },
  { path: '/texts', label: '文章', icon: PenLineIcon },
  { path: '/applications', label: '応募先', icon: Building2Icon },
  { path: '/pdf', label: 'PDF 出力', icon: FileDownIcon },
];
