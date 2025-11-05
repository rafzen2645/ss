import { PrismaClient, LanguageDirection, TranslationStatus, FormStatus, FormType } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@sirajiron.com.bd";
  const editorEmail = "editor@sirajiron.com.bd";
  const adminPassword = await hash("Admin@123", 12);
  const editorPassword = await hash("Editor@123", 12);

  // Languages
  const languages = await Promise.all(
    [
      {
        code: "en",
        name: "English",
        direction: LanguageDirection.LTR,
        isDefault: true,
      },
      {
        code: "bn",
        name: "Bangla",
        direction: LanguageDirection.LTR,
        isDefault: false,
      },
    ].map((language) =>
      prisma.language.upsert({
        where: { code: language.code },
        update: language,
        create: language,
      }),
    ),
  );

  const languageMap = Object.fromEntries(languages.map((lang) => [lang.code, lang]));

  // Permissions & Roles
  const permissionCodes = [
    "manage_users",
    "manage_roles",
    "manage_pages",
    "manage_services",
    "manage_sister_concerns",
    "manage_galleries",
    "manage_media",
    "manage_settings",
    "manage_translations",
    "manage_forms",
    "view_reports",
    "manage_backups",
  ];

  const permissions = await Promise.all(
    permissionCodes.map((code) =>
      prisma.permission.upsert({
        where: { code },
        update: {},
        create: {
          code,
          description: code.replace(/_/g, " "),
        },
      }),
    ),
  );

  const [adminRole, editorRole, contributorRole] = await Promise.all([
    prisma.role.upsert({
      where: { name: "Admin" },
      update: {},
      create: { name: "Admin", description: "Full access to all features." },
    }),
    prisma.role.upsert({
      where: { name: "Editor" },
      update: {},
      create: { name: "Editor", description: "Manage content, media, and translations." },
    }),
    prisma.role.upsert({
      where: { name: "Contributor" },
      update: {},
      create: { name: "Contributor", description: "Create drafts and submit for review." },
    }),
  ]);

  await Promise.all(
    permissions.map((permission) =>
      prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: adminRole.id,
            permissionId: permission.id,
          },
        },
        update: {},
        create: {
          roleId: adminRole.id,
          permissionId: permission.id,
        },
      }),
    ),
  );

  const editorPermissions = permissions.filter((permission) =>
    [
      "manage_pages",
      "manage_services",
      "manage_sister_concerns",
      "manage_galleries",
      "manage_media",
      "manage_translations",
      "manage_forms",
      "view_reports",
    ].includes(permission.code),
  );

  await Promise.all(
    editorPermissions.map((permission) =>
      prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: editorRole.id,
            permissionId: permission.id,
          },
        },
        update: {},
        create: {
          roleId: editorRole.id,
          permissionId: permission.id,
        },
      }),
    ),
  );

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash: adminPassword,
      displayName: "Site Administrator",
      twoFactorEnabled: false,
    },
  });

  const editorUser = await prisma.user.upsert({
    where: { email: editorEmail },
    update: {},
    create: {
      email: editorEmail,
      passwordHash: editorPassword,
      displayName: "Content Editor",
      twoFactorEnabled: false,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: adminUser.id,
        roleId: adminRole.id,
      },
    },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: editorUser.id,
        roleId: editorRole.id,
      },
    },
    update: {},
    create: {
      userId: editorUser.id,
      roleId: editorRole.id,
    },
  });

  // Media placeholders
  const mediaAssets = await Promise.all(
    [
      {
        filename: "hero-factory.jpg",
        url: "https://images.unsplash.com/photo-1473093226795-af9932fe5856",
        altText: "Steel fabrication facility",
      },
      {
        filename: "service-cutting.jpg",
        url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
        altText: "Precision cutting service",
      },
      {
        filename: "service-forging.jpg",
        url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
        altText: "Sheet forging",
      },
      {
        filename: "service-pipecore.jpg",
        url: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
        altText: "Pipe cores",
      },
      {
        filename: "service-coilform.jpg",
        url: "https://images.unsplash.com/photo-1582719478250-44b9de172181",
        altText: "Coil forming",
      },
      {
        filename: "gallery-production.jpg",
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        altText: "Production floor",
      },
      {
        filename: "gallery-quality.jpg",
        url: "https://images.unsplash.com/photo-1505739779275-26ec78c70da9",
        altText: "Quality assurance",
      },
    ].map((item) =>
      prisma.media.upsert({
        where: { hash: item.url },
        update: {},
        create: {
          filename: item.filename,
          url: item.url,
          mimeType: "image/jpeg",
          size: 0,
          storageKey: item.url,
          thumbnailUrl: item.url,
          altText: item.altText,
        },
      }),
    ),
  );

  const [heroMedia, cuttingMedia, forgingMedia, pipeMedia, coilMedia] = mediaAssets;

  // Services
  await Promise.all(
    [
      {
        slug: "precision-cutting",
        order: 1,
        translations: {
          en: {
            name: "Precision Cutting",
            summary:
              "High-tolerance sheet and plate cutting with CNC automation, plasma, and fiber laser.",
            body: {
              intro:
                "Our cutting centers operate 24/7 to deliver tight-tolerance components for infrastructure, power, and manufacturing clients.",
              capabilities: [
                "Laser, plasma, and waterjet cutting",
                "Mild steel up to 60mm thickness",
                "Advanced nesting for material optimization",
                "Certified welding preparation",
              ],
            },
          },
          bn: {
            name: "প্রিসিশন কাটিং",
            summary:
              "সিএনসি অটোমেশন, প্লাজমা ও ফাইবার লেজারে উচ্চ নির্ভুল শিট ও প্লেট কাটিং।",
            body: {
              intro:
                "আমাদের কাটিং সেন্টার ২৪/৭ পরিচালিত হয় যাতে অবকাঠামো, বিদ্যুৎ ও উৎপাদন খাতের জন্য নির্ভুল উপাদান সরবরাহ করা যায়।",
              capabilities: [
                "লেজার, প্লাজমা ও ওয়াটারজেট কাটিং",
                "৬০ মিমি পর্যন্ত মাইল্ড স্টিল",
                "উন্নত নেস্টিং দ্বারা উপকরণ অপ্টিমাইজেশন",
                "সার্টিফায়েড ওয়েল্ডিং প্রস্তুতি",
              ],
            },
          },
        },
        mediaId: cuttingMedia.id,
      },
      {
        slug: "sheet-forging",
        order: 2,
        translations: {
          en: {
            name: "Sheet Forging",
            summary:
              "Industrial forming, bending, and forging with controlled heating, quenching, and finishing.",
            body: {
              intro:
                "From heavy-gauge plate structures to architectural finishes, our forging line combines hydraulic presses with CNC measurement for unmatched repeatability.",
              capabilities: [
                "Press capacities up to 600 tons",
                "Robotic finishing stations",
                "Non-destructive testing lab",
                "Automated shot blasting",
              ],
            },
          },
          bn: {
            name: "শিট ফর্জিং",
            summary:
              "নিয়ন্ত্রিত হিটিং, কুয়েনচিং ও ফিনিশিং সহ শিল্প ফর্মিং, বেন্ডিং ও ফর্জিং।",
            body: {
              intro:
                "হেভি গেজ প্লেট স্ট্রাকচার থেকে আর্কিটেকচারাল ফিনিশ—আমাদের ফর্জিং লাইন হাইড্রোলিক প্রেস ও সিএনসি মেজারমেন্টের সমন্বয়ে অতুলনীয় পুনরাবৃত্তি নিশ্চিত করে।",
              capabilities: [
                "৬০০ টন পর্যন্ত প্রেস সক্ষমতা",
                "রোবটিক ফিনিশিং স্টেশন",
                "নন-ডেস্ট্রাকটিভ টেস্টিং ল্যাব",
                "স্বয়ংক্রিয় শট ব্লাস্টিং",
              ],
            },
          },
        },
        mediaId: forgingMedia.id,
      },
      {
        slug: "pipecores",
        order: 3,
        translations: {
          en: {
            name: "PipeCores",
            summary:
              "Durable pipe cores, mandrels, and tube assemblies for concrete, textile, and mechanical applications.",
            body: {
              intro:
                "We engineer PipeCores with induction hardening, precise balancing, and corrosion protection—essential for productivity in demanding production lines.",
              capabilities: [
                "Large-diameter mandrels up to 1.8m",
                "Dynamic balancing to ISO 1940",
                "Corrosion-resistant coatings",
                "Rapid refurbishment programs",
              ],
            },
          },
          bn: {
            name: "পাইপকোরস",
            summary:
              "কংক্রিট, টেক্সটাইল ও যান্ত্রিক ব্যবহার উপযোগী টেকসই পাইপ কোর, ম্যান্ড্রেল ও টিউব অ্যাসেম্বলি।",
            body: {
              intro:
                "আমরা ইনডাকশন হার্ডনিং, নির্ভুল ব্যালান্সিং ও করোশন প্রটেকশনের মাধ্যমে পাইপকোরস প্রস্তুত করি—যা উৎপাদন লাইনে উৎপাদনশীলতা নিশ্চিত করে।",
              capabilities: [
                "১.৮ মিটার পর্যন্ত বড় ব্যাসের ম্যান্ড্রেল",
                "আইএসও ১৯৪০ অনুযায়ী ডায়নামিক ব্যালান্সিং",
                "জং প্রতিরোধী কোটিং",
                "দ্রুত পুনর্বাসন প্রোগ্রাম",
              ],
            },
          },
        },
        mediaId: pipeMedia.id,
      },
      {
        slug: "coilform",
        order: 4,
        translations: {
          en: {
            name: "CoilForm",
            summary:
              "Custom coil slitting, decoiling, and rolling services with integrated inspection and packing.",
            body: {
              intro:
                "Our CoilForm service supports appliance, automotive, and construction partners with reliable just-in-time deliveries.",
              capabilities: [
                "Slitting width tolerance ±0.1mm",
                "Automatic thickness measurement",
                "Protective wrapping and VCI packaging",
                "EDI-enabled scheduling",
              ],
            },
          },
          bn: {
            name: "কয়েলফর্ম",
            summary:
              "ইন্টিগ্রেটেড ইন্সপেকশন ও প্যাকিং সহ কাস্টম কয়েল স্লিটিং, ডিকয়েলিং ও রোলিং সেবা।",
            body: {
              intro:
                "আমাদের কয়েলফর্ম সেবা গৃহস্থালী যন্ত্রপাতি, অটোমোটিভ ও নির্মাণ অংশীদারদের জন্য নির্ভরযোগ্য সময়মতো ডেলিভারি নিশ্চিত করে।",
              capabilities: [
                "±০.১ মিমি সহ স্লিটিং প্রস্থ",
                "স্বয়ংক্রিয় পুরুত্ব মাপ",
                "প্রোটেকটিভ র‍্যাপিং ও ভিসিআই প্যাকেজিং",
                "EDI-সমর্থিত সময়সূচী",
              ],
            },
          },
        },
        mediaId: coilMedia.id,
      },
    ].map(async (service) => {
      const record = await prisma.service.upsert({
        where: { slug: service.slug },
        update: { order: service.order },
        create: {
          slug: service.slug,
          order: service.order,
        },
      });

      await prisma.serviceMedia.upsert({
        where: {
          serviceId_mediaId: {
            serviceId: record.id,
            mediaId: service.mediaId,
          },
        },
        update: {},
        create: {
          serviceId: record.id,
          mediaId: service.mediaId,
          order: 1,
        },
      });

      await Promise.all(
        Object.entries(service.translations).map(([code, translation]) =>
          prisma.serviceTranslation.upsert({
            where: {
              serviceId_languageId: {
                serviceId: record.id,
                languageId: languageMap[code]?.id ?? languageMap.en.id,
              },
            },
            update: {
              name: translation.name,
              summary: translation.summary,
              body: translation.body as unknown as object,
            },
            create: {
              serviceId: record.id,
              languageId: languageMap[code]?.id ?? languageMap.en.id,
              name: translation.name,
              summary: translation.summary,
              body: translation.body as unknown as object,
            },
          }),
        ),
      );

      return record;
    }),
  );

  // Sister concerns
  await Promise.all(
    [
      {
        slug: "monowara-textiles",
        order: 1,
        website: "https://www.monowaratextiles.com",
        translations: {
          en: {
            name: "Monowara Textiles",
            summary:
              "Sustainable apparel manufacturing with vertical knitting, dyeing, and finishing facilities.",
          },
          bn: {
            name: "মনোয়ারা টেক্সটাইলস",
            summary:
              "ভার্টিক্যাল নিটিং, ডাইং ও ফিনিশিং সুবিধাসহ টেকসই পোশাক প্রস্তুতকারক।",
          },
        },
      },
      {
        slug: "everlucky-pvt-ltd",
        order: 2,
        translations: {
          en: {
            name: "Everlucky Pvt Ltd",
            summary: "Integrated supply-chain partner for garments, trims, and sourcing.",
          },
          bn: {
            name: "এভারলাকি প্রাইভেট লিমিটেড",
            summary: "গার্মেন্টস, ট্রিমস ও সোর্সিংয়ের জন্য ইন্টিগ্রেটেড সাপ্লাই চেইন পার্টনার।",
          },
        },
      },
      {
        slug: "siraj-shipping",
        order: 3,
        translations: {
          en: {
            name: "Siraj Shipping",
            summary:
              "Logistics, lighterage, and marine services supporting coastal and inland waterways.",
          },
          bn: {
            name: "সিরাজ শিপিং",
            summary:
              "উপকূলীয় ও অভ্যন্তরীণ জলপথে লজিস্টিকস, লাইটারেজ ও মেরিন সেবা।",
          },
        },
      },
      {
        slug: "mahi-trading",
        order: 4,
        translations: {
          en: {
            name: "Mahi Trading",
            summary: "Global commodities and raw material sourcing for steel and textile industries.",
          },
          bn: {
            name: "মাহি ট্রেডিং",
            summary: "স্টিল ও টেক্সটাইল শিল্পের জন্য বৈশ্বিক পণ্য ও কাঁচামাল সংগ্রহ।",
          },
        },
      },
    ].map(async (concern) => {
      const record = await prisma.sisterConcern.upsert({
        where: { slug: concern.slug },
        update: { order: concern.order, website: concern.website ?? null },
        create: {
          slug: concern.slug,
          order: concern.order,
          website: concern.website,
        },
      });

      await Promise.all(
        Object.entries(concern.translations).map(([code, translation]) =>
          prisma.sisterConcernTranslation.upsert({
            where: {
              sisterConcernId_languageId: {
                sisterConcernId: record.id,
                languageId: languageMap[code]?.id ?? languageMap.en.id,
              },
            },
            update: {
              name: translation.name,
              summary: translation.summary,
            },
            create: {
              sisterConcernId: record.id,
              languageId: languageMap[code]?.id ?? languageMap.en.id,
              name: translation.name,
              summary: translation.summary,
            },
          }),
        ),
      );

      return record;
    }),
  );

  // Gallery
  const gallery = await prisma.gallery.upsert({
    where: { slug: "main-gallery" },
    update: {},
    create: {
      slug: "main-gallery",
      name: "Main Gallery",
      description: "Facilities, production, and product highlights",
      coverMediaId: heroMedia.id,
    },
  });

  await Promise.all(
    mediaAssets.map((media, index) =>
      prisma.galleryItem.upsert({
        where: {
          galleryId_mediaId: {
            galleryId: gallery.id,
            mediaId: media.id,
          },
        },
        update: { order: index },
        create: {
          galleryId: gallery.id,
          mediaId: media.id,
          order: index,
        },
      }),
    ),
  );

  // Settings
  await Promise.all([
    prisma.setting.upsert({
      where: { key: "site.contact" },
      update: {
        value: {
          email: "sirajiron@gmail.com",
          phone: "+8801724696951",
          address: "53/54, N.C.G Road, Postogola, Shosanghat, Dhaka-1204",
          hours: "Sun – Thu: 9:00 AM – 6:00 PM",
          mapEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ?? "",
        },
      },
      create: {
        key: "site.contact",
        group: "site",
        dataType: "JSON",
        value: {
          email: "sirajiron@gmail.com",
          phone: "+8801724696951",
          address: "53/54, N.C.G Road, Postogola, Shosanghat, Dhaka-1204",
          hours: "Sun – Thu: 9:00 AM – 6:00 PM",
          mapEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ?? "",
        },
      },
    }),
    prisma.setting.upsert({
      where: { key: "site.social" },
      update: {
        value: {
          facebook: "https://www.facebook.com/sirajiron",
          linkedin: "https://www.linkedin.com/company/sirajiron",
          youtube: "https://www.youtube.com/@sirajiron",
        },
      },
      create: {
        key: "site.social",
        group: "site",
        dataType: "JSON",
        value: {
          facebook: "https://www.facebook.com/sirajiron",
          linkedin: "https://www.linkedin.com/company/sirajiron",
          youtube: "https://www.youtube.com/@sirajiron",
        },
      },
    }),
  ]);

  // Page structure (Home)
  const homePage = await prisma.page.upsert({
    where: { slug: "home" },
    update: {},
    create: {
      slug: "home",
      type: "LANDING",
      status: "PUBLISHED",
      publishedAt: new Date(),
    },
  });

  await Promise.all(
    [
      {
        language: "en",
        title: "Siraj Iron Pvt. Ltd.",
        description:
          "Precision steel fabrication, sheet forging, and industrial services across Bangladesh.",
        sections: {
          hero: {
            style: "image",
            headline: "Siraj Iron Pvt. Ltd.",
            subheadline:
              "Precision steel fabrication, advanced sheet forging, and engineered solutions for critical infrastructure.",
            ctaPrimary: {
              label: "Explore Our Services",
              href: "/en/services",
            },
            ctaSecondary: {
              label: "Contact Us",
              href: "#contact",
            },
            mediaId: heroMedia.id,
          },
          about: {
            title: "About Siraj Iron",
            body:
              "For over two decades, Siraj Iron Pvt. Ltd. has powered Bangladesh's industrial transformation with precision sheet metal, pipe core engineering, and turnkey steel fabrication.",
            stats: [
              { label: "Years of Excellence", value: "25+" },
              { label: "Completed Projects", value: "480+" },
              { label: "Happy Clients", value: "320+" },
            ],
          },
          excellence: {
            title: "Siraj Iron Excellence",
            items: [
              {
                title: "ISO 9001:2015",
                description: "Certified quality management systems across every production line.",
                icon: "shield-check",
              },
              {
                title: "Sustainable Operations",
                description: "Energy-efficient furnaces, recycled raw materials, and closed-loop cooling.",
                icon: "leaf",
              },
              {
                title: "Advanced Testing",
                description: "Non-destructive testing, tensile analysis, and metallurgical labs in-house.",
                icon: "flask-conical",
              },
            ],
          },
        },
      },
      {
        language: "bn",
        title: "সিরাজ আয়রন প্রাইভেট লিমিটেড",
        description:
          "বাংলাদেশ জুড়ে নির্ভুল স্টিল ফ্যাব্রিকেশন, শিট ফর্জিং ও শিল্প সেবা।",
        sections: {
          hero: {
            style: "image",
            headline: "সিরাজ আয়রন প্রাইভেট লিমিটেড",
            subheadline:
              "নির্ভুল স্টিল ফ্যাব্রিকেশন, উন্নত শিট ফর্জিং ও গুরুত্বপূর্ণ অবকাঠামোর জন্য প্রকৌশল সমাধান।",
            ctaPrimary: {
              label: "আমাদের সেবা দেখুন",
              href: "/bn/services",
            },
            ctaSecondary: {
              label: "যোগাযোগ করুন",
              href: "#contact",
            },
            mediaId: heroMedia.id,
          },
          about: {
            title: "সিরাজ আয়রন সম্পর্কে",
            body:
              "দুই দশকেরও বেশি সময় ধরে সিরাজ আয়রন প্রাইভেট লিমিটেড নির্ভুল শিট মেটাল, পাইপকোর প্রকৌশল ও টার্নকি স্টিল ফ্যাব্রিকেশন দিয়ে বাংলাদেশের শিল্প উন্নয়নে কাজ করছে।",
            stats: [
              { label: "বছরের অভিজ্ঞতা", value: "২৫+" },
              { label: "সমাপ্ত প্রকল্প", value: "৪৮০+" },
              { label: "সন্তুষ্ট গ্রাহক", value: "৩২০+" },
            ],
          },
          excellence: {
            title: "সিরাজ আয়রনের উৎকর্ষ",
            items: [
              {
                title: "আইএসও ৯০০১:২০১৫",
                description: "প্রতিটি উৎপাদন লাইনে সার্টিফায়েড মান ব্যবস্থাপনা।",
                icon: "shield-check",
              },
              {
                title: "টেকসই কার্যক্রম",
                description: "শক্তি সাশ্রয়ী ফার্নেস, পুনর্ব্যবহৃত কাঁচামাল ও ক্লোজড-লুপ কুলিং।",
                icon: "leaf",
              },
              {
                title: "উন্নত পরীক্ষণ",
                description: "নন-ডেস্ট্রাকটিভ টেস্টিং, টেনসাইল বিশ্লেষণ ও ধাতব ল্যাব।",
                icon: "flask-conical",
              },
            ],
          },
        },
      },
    ].map(async (version, index) => {
      const languageId = languageMap[version.language]?.id ?? languageMap.en.id;
      const pageVersion = await prisma.pageVersion.upsert({
        where: {
          pageId_languageId_versionNumber: {
            pageId: homePage.id,
            languageId,
            versionNumber: 1,
          },
        },
        update: {
          title: version.title,
          description: version.description,
          sections: version.sections as unknown as object,
          isPublished: true,
          publishedAt: new Date(),
        },
        create: {
          pageId: homePage.id,
          languageId,
          versionNumber: 1,
          title: version.title,
          description: version.description,
          sections: version.sections as unknown as object,
          heroImageId: heroMedia.id,
          isPublished: true,
          publishedAt: new Date(),
        },
      });

      if (index === 0) {
        await prisma.page.update({
          where: { id: homePage.id },
          data: { currentVersionId: pageVersion.id },
        });
      }

      return pageVersion;
    }),
  );

  // Translation memory sample entries
  const translationKeys = await Promise.all(
    [
      {
        namespace: "common",
        key: "companyName",
        defaultText: "Siraj Iron Pvt. Ltd.",
      },
      {
        namespace: "forms",
        key: "successContact",
        defaultText: "Thank you! Our team will reach out shortly.",
      },
    ].map((record) =>
      prisma.translationKey.upsert({
        where: {
          namespace_key: {
            namespace: record.namespace,
            key: record.key,
          },
        },
        update: {},
        create: record,
      }),
    ),
  );

  await Promise.all(
    translationKeys.map((keyRecord) =>
      Promise.all(
        languages.map((language) =>
          prisma.translationValue.upsert({
            where: {
              translationKeyId_languageId: {
                translationKeyId: keyRecord.id,
                languageId: language.id,
              },
            },
            update: {
              text: keyRecord.defaultText,
              status: TranslationStatus.APPROVED,
            },
            create: {
              translationKeyId: keyRecord.id,
              languageId: language.id,
              text: keyRecord.defaultText,
              status: TranslationStatus.APPROVED,
            },
          }),
        ),
      ),
    ),
  );

  // Example form submissions
  await prisma.formSubmission.upsert({
    where: { id: "seed-contact" },
    update: {},
    create: {
      id: "seed-contact",
      type: FormType.CONTACT,
      status: FormStatus.NEW,
      data: {
        fullName: "Mahmud Hasan",
        email: "mahmud@example.com",
        phone: "+8801XXXXXXXXX",
        message: "Looking for sheet forging support for a new infrastructure project.",
      },
    },
  });

  await prisma.formSubmission.upsert({
    where: { id: "seed-quote" },
    update: {},
    create: {
      id: "seed-quote",
      type: FormType.QUOTE,
      status: FormStatus.IN_REVIEW,
      data: {
        fullName: "Farzana Karim",
        email: "farzana@example.com",
        phone: "+8801XXXXXXXXX",
        company: "Delta Infrastructure",
        productSpecs: "Pipe cores 6 inch diameter, induction hardened",
        quantity: "120 units",
        deliveryDate: "2025-01-20",
        additionalNotes: "Include corrosion-resistant coating and packaging.",
      },
      assignedToId: editorUser.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
