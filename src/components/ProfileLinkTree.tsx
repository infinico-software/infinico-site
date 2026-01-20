"use client";

import { useState } from "react";
import { PROFILES, COMPANY } from "@/config/runtime";
import Image from "next/image";
import { Mail, Download, ExternalLink, Copy, Check } from "lucide-react";

// Brand icons with official logos
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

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
  const [wechatCopied, setWechatCopied] = useState(false);

  const handleWeChatClick = async (e: React.MouseEvent, wechatId: string) => {
    e.preventDefault();

    // Copy WeChat ID to clipboard
    try {
      await navigator.clipboard.writeText(wechatId);
      setWechatCopied(true);
      setTimeout(() => setWechatCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = wechatId;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setWechatCopied(true);
      setTimeout(() => setWechatCopied(false), 2000);
    }

    // Try to open WeChat app - will work if app is installed
    setTimeout(() => {
      window.location.href = `weixin://dl/business/?t=${wechatId}`;
    }, 100);
  };

  const links = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/${profile.whatsapp}`,
      icon: WhatsAppIcon,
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
            label: wechatCopied ? "ID Copied! Opening WeChat..." : `WeChat: ${profile.wechatId}`,
            href: "#",
            icon: wechatCopied ? Check : WeChatIcon,
            gradient: wechatCopied ? "from-green-500 to-green-600" : "from-green-400 to-green-500",
            hoverGradient: "hover:from-green-300 hover:to-green-400",
            isWechat: true,
            wechatId: profile.wechatId,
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
            icon: LinkedInIcon,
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
    <div className="flex min-h-screen items-center justify-center bg-black p-6">
      <div className="w-full max-w-md">
        {/* Profile Photo */}
        {profile.image && (
          <div className="mb-6 flex justify-center">
            <div className="relative h-32 w-32 overflow-hidden rounded-full ring-2 ring-white/20 ring-offset-4 ring-offset-black">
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
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">{profile.name}</h1>
          <p className="text-neutral-400">{profile.role.en}</p>
          <p className="mt-1 text-sm text-neutral-500">@ {COMPANY.name}</p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          {links.map((link, index) => {
            const Icon = link.icon;
            const isWechat = "isWechat" in link && link.isWechat;
            const wechatId = "wechatId" in link ? link.wechatId : undefined;

            if (isWechat && wechatId) {
              return (
                <button
                  key={link.id}
                  onClick={(e) => handleWeChatClick(e, wechatId)}
                  className={`group flex w-full items-center gap-4 rounded-xl bg-gradient-to-r p-4 ${link.gradient} ${link.hoverGradient} transform cursor-pointer shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="flex-1 text-left font-medium text-white">{link.label}</span>
                  <Copy className="h-4 w-4 text-white/60 transition-colors group-hover:text-white" />
                </button>
              );
            }

            return (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "vcard" ? "_self" : "_blank"}
                rel={link.id === "vcard" ? undefined : "noopener noreferrer"}
                className={`group flex w-full items-center gap-4 rounded-xl bg-gradient-to-r p-4 ${link.gradient} ${link.hoverGradient} transform shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <span className="flex-1 font-medium text-white">{link.label}</span>
                <ExternalLink className="h-4 w-4 text-white/60 transition-colors group-hover:text-white" />
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-neutral-500 transition-colors hover:text-white"
          >
            <span className="text-sm">Visit</span>
            <span className="text-sm font-semibold">{COMPANY.domain}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
