(function () {
  'use strict';

  const DEFAULTS = {
    name: 'Bà Tạ Thị Phương Thanh',
    title: 'Marketing Team Leader - iSMART Education',
    title2: '',
    pronoun: 'Bà',
    subject: 'Thư mời Tọa đàm Chương trình Giáo dục tích hợp Cambridge & Oxford'
  };

  // DOM Elements
  const previewContainer = document.getElementById('emailPreviewContainer');
  const previewStage = document.getElementById('previewStage');
  const nameInput = document.getElementById('recipientName');
  const titleInput = document.getElementById('recipientTitle');
  const title2Input = document.getElementById('recipientTitle2');
  const subjectInput = document.getElementById('emailSubject');
  const resetBtn = document.getElementById('resetBtn');
  const copyRichBtn = document.getElementById('copyRichBtn');
  const copyRichLabel = document.getElementById('copyRichLabel');
  const copyHtmlBtn = document.getElementById('copyHtmlBtn');
  const downloadHtmlBtn = document.getElementById('downloadHtmlBtn');
  const copySubjectBtn = document.getElementById('copySubjectBtn');
  const pronounPills = document.getElementById('pronounPills');
  const pronounModeBadge = document.getElementById('pronounModeBadge');
  const pronounHint1 = document.getElementById('pronounHint1');
  const pronounHint2 = document.getElementById('pronounHint2');
  const toastEl = document.getElementById('toast');

  let state = {
    name: DEFAULTS.name,
    title: DEFAULTS.title,
    title2: DEFAULTS.title2,
    pronoun: DEFAULTS.pronoun,
    manualPronoun: false
  };

  let toastTimer = null;
  let copyBtnTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function detectPronounFromName(name) {
    const trimmed = name.trim();
    if (!trimmed) return DEFAULTS.pronoun;
    const lower = trimmed.toLowerCase();

    const rules = [
      { prefixes: ['quý ông/bà', 'quý thầy/cô', 'quý vị', 'quý đại biểu', 'quý khách'], value: 'Quý vị' },
      { prefixes: ['ông ', 'ông.'], value: 'Ông' },
      { prefixes: ['bà ', 'bà.'], value: 'Bà' },
      { prefixes: ['thầy ', 'thầy.'], value: 'Thầy' },
      { prefixes: ['cô ', 'cô.'], value: 'Cô' },
      { prefixes: ['anh ', 'anh.'], value: 'Anh' },
      { prefixes: ['chị ', 'chị.'], value: 'Chị' }
    ];

    for (const rule of rules) {
      for (const prefix of rule.prefixes) {
        if (lower.startsWith(prefix)) {
          return rule.value;
        }
      }
    }
    return state.pronoun || DEFAULTS.pronoun;
  }

  function buildEmailTableHtml({ name, title, title2, pronoun }, isPreview) {
    const safeName = escapeHtml(name.trim() || DEFAULTS.name);
    const safeTitle = escapeHtml(title.trim());
    const safeTitle2 = escapeHtml((title2 || '').trim());
    const safePronoun = escapeHtml(pronoun || DEFAULTS.pronoun);
    const bannerSrc = window.EMAIL_BANNER_SRC || '';

    const nameAttr = isPreview ? ' data-preview-field="name"' : '';
    const titleAttr = isPreview ? ' data-preview-field="title"' : '';
    const title2Attr = isPreview ? ' data-preview-field="title2"' : '';
    const pronounAttr = isPreview ? ' data-preview-field="pronoun"' : '';

    const titleHtml = safeTitle
      ? `\n                    <div${titleAttr} style="margin-top:3px;font-size:14.5px;line-height:1.45;font-weight:400;font-style:italic;color:#22366e;">\n                      ${safeTitle}\n                    </div>`
      : '';

    const title2Html = safeTitle2
      ? `\n                    <div${title2Attr} style="margin-top:2px;font-size:14.5px;line-height:1.45;font-weight:400;font-style:italic;color:#22366e;">\n                      ${safeTitle2}\n                    </div>`
      : '';

    return `<table role="presentation" align="center" width="640" cellpadding="0" cellspacing="0" border="0" style="width:640px;max-width:100%;margin:0 auto;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #d5e6f7;">
          <!-- Hero Key Visual Banner -->
          <tr>
            <td style="padding:0;margin:0;line-height:0;font-size:0;background-color:#ffffff;">
              <img src="${bannerSrc}" alt="Tọa đàm Chương trình Giáo dục tích hợp Cambridge &amp; Oxford" width="640" style="display:block;width:100%;max-width:640px;height:auto;border:0;" />
            </td>
          </tr>

          <!-- Body with Fade Gradient from White to #b4d8f7 -->
          <tr>
            <td style="padding:28px 36px 36px 36px;background-color:#e5f2fc;background-image:linear-gradient(180deg, #ffffff 0%, #fafdff 25%, #e3f1fc 66%, #b4d8f7 100%);font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;color:#16224e;">

              <!-- Salutation (2-column layout: Kính gửi | Name + Italic Title aligned underneath) -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px 0;border-collapse:collapse;">
                <tr>
                  <td valign="top" style="padding:0 10px 0 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:15.5px;line-height:1.45;font-weight:800;color:#0e2380;white-space:nowrap;">
                    Kính gửi:
                  </td>
                  <td valign="top" style="padding:0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;">
                    <div${nameAttr} style="font-size:15.5px;line-height:1.45;font-weight:700;color:#142b6f;">
                      ${safeName}
                    </div>${titleHtml}${title2Html}
                  </td>
                </tr>
              </table>

              <!-- Opening Paragraphs -->
              <p style="margin:0 0 14px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.75;color:#16224e;text-align:justify;">
                Trong bối cảnh giáo dục phổ thông Việt Nam đang đẩy mạnh hội nhập quốc tế, cùng với những chuyển biến về chính sách và định hướng phát triển giáo dục, việc lựa chọn và triển khai các chương trình giáo dục tích hợp đang mở ra nhiều cơ hội để các nhà trường nâng cao chất lượng học thuật, phát huy bản sắc và tăng cường năng lực cạnh tranh.
              </p>

              <p style="margin:0 0 22px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.75;color:#16224e;text-align:justify;">
                Với mong muốn chia sẻ kinh nghiệm thực tiễn, kết nối nguồn lực và kiến tạo các cơ hội hợp tác trong hệ sinh thái giáo dục EQuest, <strong style="color:#0e2380;font-weight:700;">iSMART Education</strong> trân trọng kính mời <span${pronounAttr}>${safePronoun}</span> tham dự:
              </p>

              <!-- Event Title Callout Box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 24px 0;background-color:#ffffff;border:1px solid #cce3f9;border-top:4px solid #0e2380;border-radius:10px;">
                <tr>
                  <td align="center" style="padding:20px 14px;text-align:center;">
                    <span style="display:inline-block;background-color:#ee4e23;color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:5px 14px;border-radius:5px;margin-bottom:10px;">
                      TỌA ĐÀM
                    </span>
                    <div style="font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.8px;font-weight:800;color:#0e2380;line-height:1.4;margin:8px 0 6px 0;text-transform:uppercase;white-space:nowrap;letter-spacing:-0.2px;">
                      CHƯƠNG TRÌNH GIÁO DỤC TÍCH HỢP CAMBRIDGE &amp; OXFORD
                    </div>
                    <div style="font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#ee4e23;line-height:1.5;">
                      Dành cho các trường phổ thông thuộc hệ thống EQuest.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Focus Areas Heading -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 12px 0;">
                <tr>
                  <td width="4" style="width:4px;background-color:#ee4e23;border-radius:2px;font-size:0;line-height:0;">&nbsp;</td>
                  <td style="padding-left:10px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:14px;font-weight:700;color:#0e2380;text-transform:uppercase;letter-spacing:0.4px;">
                    Chương trình tập trung vào ba nội dung trọng tâm
                  </td>
                </tr>
              </table>

              <!-- Focus Item 01 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 10px 0;background-color:#ffffff;border:1px solid #d5e8fa;border-left:4px solid #0e2380;border-radius:8px;">
                <tr>
                  <td width="42" valign="top" style="width:42px;padding:13px 0 13px 14px;">
                    <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:#0e2380;color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:11px;font-weight:700;border-radius:6px;">01</span>
                  </td>
                  <td valign="top" style="padding:12px 16px 12px 6px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;line-height:1.65;color:#16224e;text-align:justify;">
                    <strong style="color:#0e2380;font-weight:700;">Bối cảnh và xu hướng:</strong> Những chuyển biến về chính sách giáo dục, xu hướng quốc tế hóa và cơ hội phát triển chương trình giáo dục tích hợp tại Việt Nam.
                  </td>
                </tr>
              </table>

              <!-- Focus Item 02 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 10px 0;background-color:#ffffff;border:1px solid #d5e8fa;border-left:4px solid #0e2380;border-radius:8px;">
                <tr>
                  <td width="42" valign="top" style="width:42px;padding:13px 0 13px 14px;">
                    <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:#0e2380;color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:11px;font-weight:700;border-radius:6px;">02</span>
                  </td>
                  <td valign="top" style="padding:12px 16px 12px 6px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;line-height:1.65;color:#16224e;text-align:justify;">
                    <strong style="color:#0e2380;font-weight:700;">Giải pháp học thuật:</strong> Giới thiệu chương trình giáo dục tích hợp Cambridge và Oxford; chia sẻ kinh nghiệm thực tiễn về thiết kế chương trình, phát triển đội ngũ, tổ chức triển khai và đảm bảo chất lượng giáo dục.
                  </td>
                </tr>
              </table>

              <!-- Focus Item 03 -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 24px 0;background-color:#ffffff;border:1px solid #d5e8fa;border-left:4px solid #0e2380;border-radius:8px;">
                <tr>
                  <td width="42" valign="top" style="width:42px;padding:13px 0 13px 14px;">
                    <span style="display:inline-block;width:24px;height:24px;line-height:24px;text-align:center;background-color:#0e2380;color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:11px;font-weight:700;border-radius:6px;">03</span>
                  </td>
                  <td valign="top" style="padding:12px 16px 12px 6px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;line-height:1.65;color:#16224e;text-align:justify;">
                    <strong style="color:#0e2380;font-weight:700;">Mô hình hợp tác phát triển:</strong> Thảo luận các phương án hợp tác linh hoạt, chia sẻ nguồn lực chuyên môn, tôn trọng quyền tự chủ, phát huy thế mạnh và bản sắc của từng nhà trường.
                  </td>
                </tr>
              </table>

              <!-- Logistics Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 24px 0;background-color:#0e2788;background-image:linear-gradient(135deg, #0c217a 0%, #1539a8 65%, #1d54c9 100%);border-radius:12px;">
                <tr>
                  <td style="padding:20px 22px;color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 12px 0;">
                      <tr>
                        <td width="4" style="width:4px;background-color:#ee4e23;border-radius:2px;font-size:0;line-height:0;">&nbsp;</td>
                        <td style="padding-left:8px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#ffd1c2;">
                          Thông tin sự kiện
                        </td>
                      </tr>
                    </table>
                    <p style="margin:0 0 8px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.6;color:#eef5ff;">
                      <strong style="color:#ffffff;">&#128339;&nbsp; Thời gian:</strong> 09:00 – 11:25 | Thứ Bảy, ngày 19/12/2026.
                    </p>
                    <p style="margin:0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.6;color:#eef5ff;">
                      <strong style="color:#ffffff;">&#128205;&nbsp; Địa điểm:</strong> Hội trường tầng 6 – Trường Liên cấp THCS, Tiểu học tư thục Ngôi Sao Hà Nội.
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Agenda Card (White to #b4d8f7 Gradient) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 24px 0;background-color:#eef7fe;background-image:linear-gradient(180deg, #ffffff 0%, #f5faff 48%, #d7ebfc 80%, #b4d8f7 100%);border:1px solid #cce3f9;border-radius:14px;">
                <tr>
                  <td style="padding:26px 26px 28px 26px;">
                    <!-- Agenda Header -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px 0;">
                      <tr>
                        <td width="5" style="width:5px;background-color:#ee4e23;border-radius:2px;font-size:0;line-height:0;">&nbsp;</td>
                        <td style="padding-left:14px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:21px;font-weight:800;line-height:1.2;color:#0e2380;text-transform:uppercase;">
                          NỘI DUNG<br />CHƯƠNG TRÌNH
                        </td>
                      </tr>
                    </table>

                    <!-- Agenda Rows -->
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                      <tr>
                        <th align="left" width="112" style="width:112px;padding:0 0 12px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:14px;font-weight:800;color:#0e2380;text-transform:uppercase;text-align:left;">
                          THỜI GIAN
                        </th>
                        <th width="26" style="width:26px;padding:0 0 12px 0;">&nbsp;</th>
                        <th align="left" style="padding:0 0 12px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:14px;font-weight:800;color:#0e2380;text-transform:uppercase;text-align:left;">
                          NỘI DUNG
                        </th>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">08:45 - 09:00</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Đón tiếp đại biểu &amp; khách mời</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">09:00 - 09:05</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Khai mạc chương trình</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">09:05 - 09:10</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Phát biểu chào mừng</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">09:10 - 09:25</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Bối cảnh và xu hướng giáo dục</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">09:25 - 10:05</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">
                          Giới thiệu chương trình giáo dục tích hợp
                          <div style="margin-top:6px;padding-left:4px;font-style:italic;font-weight:400;font-size:12.8px;line-height:1.75;color:#16245c;">
                            &bull;&nbsp; Cambridge International Education (CIE)<br />
                            &bull;&nbsp; Oxford International Curriculum (OIC)
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">10:05 - 10:20</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Tiệc trà</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">10:20 - 10:50</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Chia sẻ các mô hình hợp tác phát triển</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">10:50 - 11:20</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Thảo luận</td>
                      </tr>
                      <tr>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:600;color:#0f1b4c;white-space:nowrap;">11:20 - 11:25</td>
                        <td valign="top" align="center" style="padding:7px 4px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;color:#0e2380;">|</td>
                        <td valign="top" style="padding:7px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:500;color:#121f52;line-height:1.55;">Bế mạc chương trình</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Closing & Sign-off -->
              <p style="margin:0 0 16px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.75;color:#121f52;text-align:justify;">
                Thông qua buổi tọa đàm, iSMART Education kỳ vọng cùng các nhà trường trao đổi những góc nhìn chiến lược, xác định các cơ hội hợp tác thiết thực và từng bước xây dựng một hệ sinh thái giáo dục tích hợp với những chuẩn mực chung về chất lượng, đồng thời phát huy sự đa dạng và bản sắc riêng của mỗi nhà trường.
              </p>

              <!-- Core Values Motto Highlight -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin:0 0 16px 0;background-color:#ffffff;border:1px solid #cce3f9;border-left:4px solid #ee4e23;border-radius:8px;">
                <tr>
                  <td align="center" style="padding:12px 16px;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13px;font-weight:700;font-style:italic;color:#0e2380;line-height:1.55;text-align:center;">
                    Chuẩn mực quốc tế – Bản sắc Việt Nam<br />
                    Chất lượng thực chất – Phát triển bền vững
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 22px 0;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:13.5px;line-height:1.75;color:#121f52;text-align:justify;">
                Sự hiện diện và những ý kiến đóng góp của <span${pronounAttr}>${safePronoun}</span> sẽ góp phần quan trọng vào thành công của chương trình cũng như định hướng hợp tác phát triển trong thời gian tới.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                <tr>
                  <td align="right" style="text-align:right;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;">
                    <div style="font-size:14px;font-weight:600;font-style:italic;color:#121f52;margin-bottom:4px;">
                      Trân trọng kính mời!
                    </div>
                    <div style="font-size:16px;font-weight:800;color:#0e2380;letter-spacing:0.3px;margin-bottom:2px;">
                      iSMART Education
                    </div>
                    <div style="font-size:12.5px;font-weight:500;color:#22366e;">
                      Member of EQuest Education Group
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer Brand Strip -->
          <tr>
            <td style="padding:14px 36px;background-color:#0e2585;background-image:linear-gradient(90deg, #0b1f75 0%, #1542b3 55%, #0e2a8c 100%);border-top:3px solid #ee4e23;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                <tr>
                  <td align="left" style="font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:12px;font-weight:700;color:#ffffff;">
                    iSMART Education
                  </td>
                  <td align="right" style="font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;font-size:11.5px;font-weight:500;color:#cfe2ff;">
                    Member of EQuest Education Group
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>`;
  }

  function buildFullHtmlDocument(data) {
    const tableHtml = buildEmailTableHtml(data, false);
    return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(DEFAULTS.subject)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:16px 0;background-color:#ffffff;font-family:'Montserrat', 'Segoe UI', Roboto, Arial, sans-serif;-webkit-font-smoothing:antialiased;">
  <!-- Main 640px Centered Email Container (No 100% outer wrapper so Gmail never shifts it right) -->
  ${tableHtml}
</body>
</html>`;
  }

  function buildPlainText({ name, title, title2, pronoun }) {
    const cleanName = name.trim() || DEFAULTS.name;
    const cleanTitle = title.trim();
    const cleanTitle2 = (title2 || '').trim();
    const cleanPronoun = pronoun || DEFAULTS.pronoun;
    const headerLines = [`Kính gửi: ${cleanName}`];
    if (cleanTitle) headerLines.push(cleanTitle);
    if (cleanTitle2) headerLines.push(cleanTitle2);
    return [
      ...headerLines,
      '',
      'Trong bối cảnh giáo dục phổ thông Việt Nam đang đẩy mạnh hội nhập quốc tế, cùng với những chuyển biến về chính sách và định hướng phát triển giáo dục, việc lựa chọn và triển khai các chương trình giáo dục tích hợp đang mở ra nhiều cơ hội để các nhà trường nâng cao chất lượng học thuật, phát huy bản sắc và tăng cường năng lực cạnh tranh.',
      '',
      `Với mong muốn chia sẻ kinh nghiệm thực tiễn, kết nối nguồn lực và kiến tạo các cơ hội hợp tác trong hệ sinh thái giáo dục EQuest, iSMART Education trân trọng kính mời ${cleanPronoun} tham dự:`,
      '',
      'TỌA ĐÀM: CHƯƠNG TRÌNH GIÁO DỤC TÍCH HỢP CAMBRIDGE & OXFORD',
      'Dành cho các trường phổ thông thuộc hệ thống EQuest.',
      '',
      'THÔNG TIN SỰ KIỆN:',
      '- Thời gian: 09:00 – 11:25 | Thứ Bảy, ngày 19/12/2026.',
      '- Địa điểm: Hội trường tầng 6 – Trường Liên cấp THCS, Tiểu học tư thục Ngôi Sao Hà Nội.',
      '',
      'NỘI DUNG CHƯƠNG TRÌNH:',
      '- 08:45 - 09:00 | Đón tiếp đại biểu & khách mời',
      '- 09:00 - 09:05 | Khai mạc chương trình',
      '- 09:05 - 09:10 | Phát biểu chào mừng',
      '- 09:10 - 09:25 | Bối cảnh và xu hướng giáo dục',
      '- 09:25 - 10:05 | Giới thiệu chương trình giáo dục tích hợp (Cambridge International Education & Oxford International Curriculum)',
      '- 10:05 - 10:20 | Tiệc trà',
      '- 10:20 - 10:50 | Chia sẻ các mô hình hợp tác phát triển',
      '- 10:50 - 11:20 | Thảo luận',
      '- 11:20 - 11:25 | Bế mạc chương trình',
      '',
      `Sự hiện diện và những ý kiến đóng góp của ${cleanPronoun} sẽ góp phần quan trọng vào thành công của chương trình cũng như định hướng hợp tác phát triển trong thời gian tới.`,
      '',
      'Trân trọng kính mời!',
      'iSMART Education — Member of EQuest Education Group'
    ].join('\n');
  }

  function renderPreview(changedField) {
    previewContainer.innerHTML = buildEmailTableHtml(state, true);
    updatePronounUI();

    if (changedField) {
      const targets = previewContainer.querySelectorAll(`[data-preview-field="${changedField}"]`);
      targets.forEach((el) => {
        el.classList.remove('preview-flash');
        void el.offsetWidth;
        el.classList.add('preview-flash');
      });
    }
  }

  function updatePronounUI() {
    pronounHint1.textContent = state.pronoun;
    pronounHint2.textContent = state.pronoun;

    pronounModeBadge.textContent = state.manualPronoun ? 'Đang chọn thủ công' : 'Tự động theo tên';
    pronounModeBadge.classList.toggle('manual', state.manualPronoun);

    const pills = pronounPills.querySelectorAll('.pill-btn');
    pills.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pronoun === state.pronoun);
    });
  }

  function showToast(message, isSuccess = true) {
    toastEl.textContent = message;
    toastEl.classList.toggle('success', isSuccess);
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  async function copyRichEmail() {
    const html = buildEmailTableHtml(state, false);
    const plain = buildPlainText(state);

    // Primary: Modern Clipboard API with text/html + text/plain
    if (navigator.clipboard && window.ClipboardItem) {
      try {
        const htmlBlob = new Blob([html], { type: 'text/html' });
        const textBlob = new Blob([plain], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': htmlBlob,
            'text/plain': textBlob
          })
        ]);
        onCopyRichSuccess();
        return;
      } catch (err) {
        // Fall through to DOM selection copy
      }
    }

    // Fallback: Temporary contenteditable container + execCommand('copy')
    const temp = document.createElement('div');
    temp.setAttribute('contenteditable', 'true');
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    temp.style.top = '0';
    temp.style.opacity = '0';
    temp.innerHTML = html;
    document.body.appendChild(temp);

    const range = document.createRange();
    range.selectNodeContents(temp);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }

    selection.removeAllRanges();
    document.body.removeChild(temp);

    if (ok) {
      onCopyRichSuccess();
    } else {
      showToast('Không thể copy tự động. Vui lòng thử trình duyệt Chrome/Edge.', false);
    }
  }

  function onCopyRichSuccess() {
    copyRichBtn.classList.add('copied');
    copyRichLabel.textContent = 'Đã copy! Dán (Ctrl+V) vào Email';
    showToast('Đã copy nội dung Email! Mở Gmail/Outlook và bấm Ctrl+V.');

    clearTimeout(copyBtnTimer);
    copyBtnTimer = setTimeout(() => {
      copyRichBtn.classList.remove('copied');
      copyRichLabel.textContent = 'Copy nội dung Email';
    }, 2600);
  }

  async function copyPlainString(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      } catch (err) {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast('Copy thất bại, vui lòng thử lại.', false);
    }
    document.body.removeChild(ta);
  }

  function slugifyVietnamese(str) {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'nguoi-nhan';
  }

  function downloadHtmlFile() {
    const fullDoc = buildFullHtmlDocument(state);
    const slug = slugifyVietnamese(state.name.trim() || DEFAULTS.name);
    const blob = new Blob([fullDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `email-marketing-${slug}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Đã tải file email-marketing-${slug}.html`);
  }

  // Event Listeners
  nameInput.addEventListener('input', (e) => {
    state.name = e.target.value;
    if (!state.manualPronoun) {
      state.pronoun = detectPronounFromName(state.name);
    }
    renderPreview('name');
  });

  titleInput.addEventListener('input', (e) => {
    state.title = e.target.value;
    renderPreview('title');
  });

  title2Input.addEventListener('input', (e) => {
    state.title2 = e.target.value;
    renderPreview('title2');
  });

  // Clear buttons
  document.querySelectorAll('.clear-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.clear;
      const input = document.getElementById(targetId);
      if (!input) return;
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    });
  });

  // Pronoun pills
  pronounPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    state.pronoun = btn.dataset.pronoun;
    state.manualPronoun = true;
    renderPreview('pronoun');
  });

  // Reset button
  resetBtn.addEventListener('click', () => {
    state = {
      name: DEFAULTS.name,
      title: DEFAULTS.title,
      title2: DEFAULTS.title2,
      pronoun: DEFAULTS.pronoun,
      manualPronoun: false
    };
    nameInput.value = DEFAULTS.name;
    titleInput.value = DEFAULTS.title;
    title2Input.value = DEFAULTS.title2;
    renderPreview('name');
    showToast('Đã khôi phục thông tin mặc định.');
  });

  // Copy & Download Actions
  copyRichBtn.addEventListener('click', copyRichEmail);

  copyHtmlBtn.addEventListener('click', () => {
    copyPlainString(
      buildFullHtmlDocument(state),
      'Đã copy toàn bộ mã nguồn HTML!'
    );
  });

  downloadHtmlBtn.addEventListener('click', downloadHtmlFile);

  copySubjectBtn.addEventListener('click', () => {
    copyPlainString(subjectInput.value, 'Đã copy tiêu đề email!');
  });

  // Desktop / Mobile Viewport Toggle
  document.querySelectorAll('.vp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      previewStage.classList.toggle('mobile-view', btn.dataset.viewport === 'mobile');
    });
  });

  // Initial Render
  renderPreview();
})();
