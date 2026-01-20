"use client";

import { PROFILES, COMPANY } from "@/config/runtime";
import Image from "next/image";
import {
  MessageCircle,
  Mail,
  Download,
  Linkedin,
  ExternalLink,
} from "lucide-react";

// WeChat icon component (not available in lucide-react)
const WeChatIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.045c.134 0 .24-.111.24-.245 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.406-.032zm-1.166 2.579c.534 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.435-.982.97-.982zm4.844 0c.534 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.435-.982.97-.982z" />
  </svg>
);

interface ProfileLinkTreeProps {
  person: "martin" | "felipe";
}

export default function ProfileLinkTree({ person }: ProfileLinkTreeProps) {
  const profile = PROFILES[person];

  const links = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${profile.whatsapp}`,
      icon: MessageCircle,
      gradient: "from-green-500 to-green-600",
      hoverGradient: "hover:from-green-400 hover:to-green-500",
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: Mail,
      gradient: "from-blue-500 to-blue-600",
      hoverGradient: "hover:from-blue-400 hover:to-blue-500",
    },
    // WeChat - only if wechatId exists
    ...(profile.wechatId
      ? [
          {
            id: "wechat",
            label: `WeChat: ${profile.wechatId}`,
            href: `weixin://dl/chat?${profile.wechatId}`,
            icon: WeChatIcon,
            gradient: "from-green-400 to-green-500",
            hoverGradient: "hover:from-green-300 hover:to-green-400",
          },
        ]
      : []),
    // LinkedIn - only if linkedin exists
    ...(profile.linkedin
      ? [
          {
            id: "linkedin",
            label: "LinkedIn",
            href: profile.linkedin,
            icon: Linkedin,
            gradient: "from-blue-600 to-blue-700",
            hoverGradient: "hover:from-blue-500 hover:to-blue-600",
          },
        ]
      : []),
    {
      id: "vcard",
      label: "Download Contact",
      href: `/api/vcard/${person}`,
      icon: Download,
      gradient: "from-neutral-600 to-neutral-700",
      hoverGradient: "hover:from-neutral-500 hover:to-neutral-600",
    },
  ];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Profile Photo */}
        {profile.image && (
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32 rounded-full overflow-hidden ring-2 ring-white/20 ring-offset-4 ring-offset-black">
              <Image
                src={profile.image}
                alt={profile.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* Profile Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">{profile.name}</h1>
          <p className="text-neutral-400">{profile.role.en}</p>
          <p className="text-sm text-neutral-500 mt-1">@ {COMPANY.name}</p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "vcard" ? "_self" : "_blank"}
                rel={link.id === "vcard" ? undefined : "noopener noreferrer"}
                className={`
                  group flex items-center gap-4 w-full p-4 rounded-xl
                  bg-gradient-to-r ${link.gradient} ${link.hoverGradient}
                  transition-all duration-300 transform hover:scale-[1.02]
                  shadow-lg hover:shadow-xl
                `}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-lg">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="flex-1 text-white font-medium">
                  {link.label}
                </span>
                <ExternalLink className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-neutral-500 hover:text-white transition-colors"
          >
            <span className="text-sm">Visit</span>
            <span className="text-sm font-semibold">{COMPANY.domain}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
