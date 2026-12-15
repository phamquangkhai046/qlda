{
  const t = (t) => document.querySelector(t),
    n = (t) => [...document.querySelectorAll(t)],
    e = (t) =>
      String(t ?? "").replace(
        /[&<>"']/g,
        (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t],
      ),
    a = (t) => String(t).padStart(2, "0"),
    s = (t) => t.getFullYear() + "-" + a(t.getMonth() + 1) + "-" + a(t.getDate()),
    i = () => s(new Date()),
    o = (t) => {
      const [n, e, a] = String(t).split("-").map(Number);
      return new Date(n, e - 1, a);
    },
    c = (t) => (t ? t.slice(8, 10) + "/" + t.slice(5, 7) + "/" + t.slice(0, 4) : ""),
    r = (t) => (t ? t.slice(8, 10) + "/" + t.slice(5, 7) : "—"),
    l = (t, n) => Math.round((o(n) - o(t)) / 864e5),
    d = (t, n) => {
      const e = o(t);
      return (e.setDate(e.getDate() + n), s(e));
    },
    h = (t) => Math.round(+t || 0).toLocaleString("vi-VN"),
    p = (t) => {
      if ("number" == typeof t) return Math.round(t);
      const n = String(t ?? "").replace(/[^\d-]/g, "");
      return n && "-" !== n ? +n : 0;
    },
    u = (t) => {
      const n = parseFloat(String(t ?? "").replace(",", "."));
      return isNaN(n) ? 0 : n;
    },
    g = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    m = () => {
      const t = new Date();
      return i() + " " + a(t.getHours()) + ":" + a(t.getMinutes());
    },
    v = (t, n) => t.reduce((t, e) => t + (+n(e) || 0), 0),
    f = (t, n, e) => Math.max(n, Math.min(e, t)),
    $ = (t, n) => (n ? Math.round((t / n) * 100) : 0),
    b = (t) =>
      String(t ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(/[^a-z0-9%]/g, "");
  function toast(n, e) {
    const a = t("#toast");
    ((a.textContent = n),
      (a.style.display = "block"),
      clearTimeout(toast.t),
      (toast.t = setTimeout(() => (a.style.display = "none"), e || 2600)));
  }
  const y = window.APP_CONFIG || {},
    k = ["Chưa làm", "Đang làm", "Chờ duyệt", "Hoàn thành", "Tạm dừng", "Hủy"],
    T = {
      "Chưa làm": "t-gry",
      "Đang làm": "t-blu",
      "Chờ duyệt": "t-yel",
      "Hoàn thành": "t-grn",
      "Tạm dừng": "t-gry",
      Hủy: "t-gry",
    },
    w = {
      "Chưa làm": "#9a948b",
      "Đang làm": "#1f5fbf",
      "Chờ duyệt": "#d99a12",
      "Hoàn thành": "#2f7d4f",
      "Tạm dừng": "#6b4f3a",
      Hủy: "#cfcac2",
    },
    x = ["Kế hoạch", "Đang thực hiện", "Tạm dừng", "Đóng"],
    C = { "Kế hoạch": "t-blu", "Đang thực hiện": "t-grn", "Tạm dừng": "t-yel", Đóng: "t-gry" },
    D = ["Đề nghị", "Đã duyệt", "Đã chi"],
    j = { "Đề nghị": "t-yel", "Đã duyệt": "t-blu", "Đã chi": "t-grn" },
    I = ["Bảo lãnh tạm ứng", "Bảo lãnh thực hiện hợp đồng", "Bảo lãnh bảo hành", "Bảo lãnh khác"],
    E = ["Còn hiệu lực", "Đã gia hạn", "Đã hoàn trả"],
    L = {
      Thu: ["Vốn ngân sách cấp", "Vốn chủ đầu tư", "Vốn vay", "Thu khác"],
      Chi: [
        "Chi phí quản lý dự án",
        "Chi phí tư vấn",
        "Bồi thường, GPMB",
        "Lệ phí, thẩm định",
        "Bảo hiểm công trình",
        "Chi phí khác",
      ],
    },
    S = [
      ["#c8371e", "Đỏ gạch"],
      ["#1f5fbf", "Xanh dương"],
      ["#2f7d4f", "Xanh lá"],
      ["#b07a00", "Vàng đất"],
      ["#7a3fb0", "Tím"],
      ["#0f7c8c", "Xanh ngọc"],
      ["#555049", "Xám"],
    ],
    M = [
      ["tong-quan", "Tổng quan"],
      ["danh-sach", "Danh sách"],
      ["kanban", "Kanban"],
      ["gantt", "Gantt"],
      ["lich", "Lịch"],
      ["han", "Hạn"],
      ["thanh-vien", "Thành viên"],
      ["hop-dong", "Hợp đồng, thanh toán"],
      ["thu-chi", "Thu chi"],
      ["tai-lieu", "Tài liệu"],
      ["hoat-dong", "Hoạt động"],
    ];
  let H = !1;
  const N = Store({
      key: "qlda",
      cols: ["projects", "tasks", "contracts", "payments", "cash", "logs", "appts", "settings", "deadlines"],
      change: () => {
        ((H = !0), schedule());
      },
      status: (n, e) => {
        const a = t("#sync");
        ((a.textContent = ("ok" === e ? "● " : "○ ") + n), (a.title = n));
      },
      auth: (n) => {
        ((t("#login").hidden = n), n && ((H = "local" === N.mode), render(), handleShare()));
      },
      authError: (t) => showErr(t),
    }),
    A = N.S;
  let P = 0;
  function schedule() {
    (cancelAnimationFrame(P), (P = requestAnimationFrame(render)));
  }
  const _ = () => (N.user && (N.user.displayName || N.user.email)) || "Tôi";
  function log(t, n) {
    N.put("logs", { id: g(), at: m(), by: _(), pid: t || "", text: n });
  }
  const B = (t, n, e) => {
      (N.put(t, n), e && log(n.projectId || n.pid || ("projects" === t ? n.id : ""), e));
    },
    G = (t) => A.projects.find((n) => n.id === t),
    q = (t) => A.contracts.find((n) => n.id === t),
    V = (t) => (G(t) || {}).name || "—",
    O = (t) => (G(t) || {}).color || "#888",
    K = (t) => A.tasks.filter((n) => n.projectId === t),
    F = (t) => ("Hoàn thành" === t.status ? 100 : f(+t.progress || 0, 0, 100)),
    R = (t) => "Hủy" !== t.status,
    X = (t) => t.due && !["Hoàn thành", "Hủy"].includes(t.status) && t.due < i(),
    U = (t) => l(t.due, i()),
    Q = (t) => "Hoàn thành" === t.status && t.due && t.doneDate && t.doneDate > t.due,
    z = (t) =>
      (t.deps || [])
        .map((t) => A.tasks.find((n) => n.id === t))
        .filter((t) => t && "Hoàn thành" !== t.status && "Hủy" !== t.status);
  function planAt(t, n) {
    const e = K(t.id).filter((t) => R(t) && t.start && t.due);
    return e.length
      ? v(e, (t) =>
          n < t.start ? 0 : n >= t.due ? 100 : (l(t.start, n) / Math.max(1, l(t.start, t.due))) * 100,
        ) / e.length
      : t.start && t.end
        ? f((l(t.start, n) / Math.max(1, l(t.start, t.end))) * 100, 0, 100)
        : null;
  }
  function actual(t) {
    const n = K(t.id).filter(R);
    return n.length ? v(n, F) / n.length : null;
  }
  // ===== [QLDA v7] Giai đoạn, 6 cột tra cứu, mã công việc =====
  const esc = e, // hàm thoát HTML (trong bộ xử lý click, "e" là sự kiện)
    STAGES = ["I. Chuẩn bị dự án", "II. Thực hiện dự án", "III. Kết thúc xây dựng"],
    APPLIES = ["Vốn nhà nước", "Tư nhân", "Cả hai"],
    FUNDS = ["Vốn nhà nước", "Tư nhân"],
    EXTRA = ["stage", "appliesTo", "legalDeadline", "agency", "docs", "legalBasis"],
    PHASE_DEF = [
      "1. Chuẩn bị dự án",
      "2. Thiết kế",
      "3. Thủ tục và mặt bằng",
      "4. Lựa chọn nhà thầu",
      "5. Thi công",
      "6. Nghiệm thu, bàn giao",
      "7. Quyết toán",
    ],
    // Mã công việc so khớp dạng chữ, GIỮ dấu chấm: "1.10" khác "1.1", "1.01" khác "10.1"
    ck = (t) =>
      String(t ?? "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ""),
    cmpCode = (t, n) => String(t || "").localeCompare(String(n || ""), "vi", { numeric: !0 });
  // Số hạng mục (1–7) của việc: lấy từ Hạng mục "5. Thi công", nếu trống thì từ mã "5.03"
  function phaseNo(t) {
    const n = String(t.phase || "").match(/^\s*(\d+)/) || String(t.code || "").match(/^\s*(\d+)\./);
    return n ? +n[1] : 0;
  }
  function phaseName(t, n) {
    const e = K(t).find((t) => String(t.phase || "").match(/^\s*(\d+)/) && phaseNo(t) === n && t.phase);
    return (e && e.phase) || PHASE_DEF[n - 1] || "Hạng mục " + n;
  }
  // Giai đoạn theo Luật XD: tự suy ra từ hạng mục nếu để trống (1 → I; 2–5 → II; 6–7 → III)
  function stageOf(t) {
    if (t.stage) return t.stage;
    const n = phaseNo(t);
    return 1 === n ? STAGES[0] : n >= 2 && n <= 5 ? STAGES[1] : n >= 6 && n <= 7 ? STAGES[2] : "";
  }
  const stageShort = (t) => (String(t).match(/^(I{1,3})\./) || [])[1] || "";
  function normStage(t) {
    const n = b(t);
    return n
      ? n.includes("ketthuc") || /^(iii|3)/.test(n)
        ? STAGES[2]
        : n.includes("thuchien") || /^(ii|2)/.test(n)
          ? STAGES[1]
          : n.includes("chuanbi") || /^(i|1)/.test(n)
            ? STAGES[0]
            : String(t).trim()
      : "";
  }
  function normApplies(t) {
    const n = b(t);
    return n
      ? n.includes("cahai") || "ca2" === n
        ? "Cả hai"
        : n.includes("nhanuoc") || n.includes("ngansach") || "nn" === n
          ? "Vốn nhà nước"
          : n.includes("tunhan") || n.includes("ngoaingansach")
            ? "Tư nhân"
            : String(t).trim()
      : "";
  }
  // Việc có áp dụng cho loại vốn này không (việc chưa ghi Áp dụng: coi như áp dụng)
  const appliesOK = (t, n) => !n || !t.appliesTo || "Cả hai" === t.appliesTo || t.appliesTo === n;
  // Đọc 6 trường từ Ghi chú dạng "Giai đoạn: … | Áp dụng: … | Thời hạn luật: … | Cơ quan: … | Hồ sơ: … | Căn cứ: …"
  function parseNoteFields(t) {
    const n = {},
      e = [],
      a = {
        giaidoan: "stage",
        apdung: "appliesTo",
        thoihanluat: "legalDeadline",
        thoihantheoluat: "legalDeadline",
        coquan: "agency",
        hoso: "docs",
        hosocanco: "docs",
        cancu: "legalBasis",
        cancuphaply: "legalBasis",
      };
    return (
      String(t || "")
        .split("|")
        .forEach((t) => {
          const s = t.match(/^\s*([^:]{2,30}):\s*([\s\S]*)$/),
            i = s && a[b(s[1])];
          i && s[2].trim() ? (n[i] = s[2].trim()) : t.trim() && e.push(t.trim());
        }),
      { f: n, rest: e.join(" | ") }
    );
  }
  function fillFromNotes(t, n) {
    const e = parseNoteFields(t.notes || (n && n.notes)).f;
    EXTRA.forEach((a) => {
      t[a] || (n && n[a]) || !e[a] || (t[a] = e[a]);
    });
  }
  // Mã trùng trong một dự án: trả về [[mã, [việc…]], …]
  function dupCodes(t) {
    const n = {};
    return (
      K(t).forEach((t) => {
        t.code && (n[ck(t.code)] = n[ck(t.code)] || []).push(t);
      }),
      Object.values(n)
        .filter((t) => t.length > 1)
        .map((t) => [t[0].code, t])
    );
  }
  // Kế hoạch đánh dấu theo giai đoạn: việc thuộc hạng mục trước, và việc đứng trước việc đang làm theo chuỗi "Làm sau"
  function stagePlan(t, n, e) {
    const a = K(t.id),
      s = new Set();
    if (
      (a.forEach((t) => {
        const e = phaseNo(t);
        e && e < n && s.add(t.id);
      }),
      e)
    ) {
      const t = [e],
        n = new Set([e]);
      for (; t.length; ) {
        const o = t.pop(),
          e = a.find((t) => t.id === o);
        (e && e.deps ? e.deps : []).forEach((e) => {
          n.has(e) || (n.add(e), s.add(e), t.push(e));
        });
      }
    }
    const i = a.filter((t) => s.has(t.id) && "Hoàn thành" !== t.status && "Hủy" !== t.status);
    return {
      mark: i.filter((t) => !t.manual).sort((t, n) => cmpCode(t.code, n.code)),
      manual: i.filter((t) => t.manual).sort((t, n) => cmpCode(t.code, n.code)),
    };
  }
  function applyStage(t, n, e, a) {
    const s = G(t.id) || t,
      o = +n ? stagePlan(s, +n, e) : { mark: [], manual: [] },
      r = c(i()),
      l = "Đánh dấu theo giai đoạn ngày " + r,
      d = { at: m(), by: _(), mark: r, prevPhase: s.curPhase || "", prevTask: s.curTask || "", tasks: [] },
      h = [];
    (a &&
      o.mark.forEach((t) => {
        (d.tasks.push({
          id: t.id,
          status: t.status || "Chưa làm",
          progress: +t.progress || 0,
          doneDate: t.doneDate || "",
          notes: t.notes || "",
          stageMark: t.stageMark || "",
        }),
          h.push({
            c: "tasks",
            it: {
              ...t,
              status: "Hoàn thành",
              progress: 100,
              doneDate: "",
              stageMark: r,
              notes: t.notes ? t.notes + "\n" + l : l,
              updated: m(),
            },
          }));
      }),
      h.length && N.putMany(h),
      B(
        "projects",
        { ...s, curPhase: String(n || ""), curTask: e || "", stageUndo: d, updated: m() },
        `Giai đoạn hiện tại → ${+n ? phaseName(s.id, +n) : "chưa chọn"}${h.length ? `: đánh dấu ${h.length} việc Hoàn thành` : ""}${o.manual.length && a ? `, giữ nguyên ${o.manual.length} việc đã sửa tay` : ""}`,
      ));
    return h.length;
  }
  function undoStage(t) {
    const n = t.stageUndo;
    if (!n) return;
    const e = [];
    let a = 0;
    (n.tasks.forEach((t) => {
      const s = A.tasks.find((n) => n.id === t.id);
      s && "Hoàn thành" === s.status && s.stageMark === n.mark
        ? e.push({ c: "tasks", it: { ...s, ...t, updated: m() } })
        : a++;
    }),
      e.length && N.putMany(e),
      B(
        "projects",
        { ...t, curPhase: n.prevPhase || "", curTask: n.prevTask || "", stageUndo: null, updated: m() },
        `Hoàn tác đánh dấu giai đoạn: trả lại ${e.length} việc`,
      ),
      toast(`Đã hoàn tác ${e.length} việc${a ? ` · ${a} việc đã bị sửa sau đó nên giữ nguyên` : ""}`, 5e3));
  }
  function stageCard(t) {
    const n = +t.curPhase || 0,
      a = t.curTask && A.tasks.find((n) => n.id === t.curTask),
      s = t.stageUndo;
    return `<div class="card"><h2>Giai đoạn hiện tại<span class="sp"></span>${s ? '<button class="sm" data-act="stageUndo">Hoàn tác</button>' : ""}<button class="sm" data-act="stage">Đổi giai đoạn</button></h2><p style="margin:0">${n ? "<b>" + e(phaseName(t.id, n)) + "</b>" : '<span class="mu">Chưa chọn. Chọn hạng mục đang làm để app tự đánh dấu các việc trước đó là Hoàn thành.</span>'}${a ? " · đang làm: " + e((a.code ? a.code + " " : "") + a.title) : ""}</p>${s ? `<p class="hint" style="margin:4px 0 0">Lần đổi gần nhất ${e(s.at.slice(0, 10).split("-").reverse().join("/"))}: đánh dấu ${s.tasks.length} việc. Bấm Hoàn tác để trả lại trạng thái trước.</p>` : ""}</div>`;
  }
  function stagePreview(t, n, a) {
    if (!+n) return '<p class="hint">Chọn hạng mục đang làm để xem các việc sẽ được đánh dấu.</p>';
    const s = stagePlan(t, +n, a),
      li = (t) =>
        `<li>${e((t.code ? t.code + " · " : "") + t.title)} <span class="mu">(${e(t.status || "Chưa làm")})</span></li>`;
    return `<p style="margin:0"><b>Đánh dấu ${s.mark.length} việc ở các hạng mục trước${a ? " và các việc đứng trước việc đang làm" : ""} là Hoàn thành?</b></p>${s.mark.length ? `<ul style="margin:4px 0;font-size:13px;max-height:200px;overflow:auto">${s.mark.map(li).join("")}</ul>` : ""}${s.manual.length ? `<p style="margin:6px 0 0">Giữ nguyên ${s.manual.length} việc đã sửa tay:</p><ul style="margin:4px 0;font-size:13px;max-height:120px;overflow:auto">${s.manual.map(li).join("")}</ul>` : ""}<p class="hint">Việc đã Hủy, việc ở hạng mục đang làm và các hạng mục sau giữ nguyên. Ngày hoàn thành để trống, ghi chú “Đánh dấu theo giai đoạn ngày ${c(i())}”. Có nút Hoàn tác cho lần đánh dấu này.</p>`;
  }
  function formStage(t, n, a) {
    ((n = n ?? (t.curPhase || "")), (a = a ?? (t.curTask || "")));
    const s = K(t.id),
      i = s
        .filter((t) => phaseNo(t) === +n && "Hủy" !== t.status)
        .sort((t, n) => cmpCode(t.code, n.code) || String(t.title).localeCompare(n.title));
    i.some((t) => t.id === a) || (a = "");
    const o = s.filter((t) => t.manual).length;
    ((xt = { k: "stage", it: t }),
      openDlg(
        `<h2>Giai đoạn hiện tại<div class="lb" style="font-weight:400">${e(t.name)}</div></h2>\n  ${fld("curPhase", "Hạng mục đang làm", n, { t: "select", opts: [["", "Chưa chọn"], ...PHASE_DEF.map((n, e) => [String(e + 1), phaseName(t.id, e + 1)])] })}${fld("curTask", "Việc cụ thể đang làm (không bắt buộc)", a, { t: "select", opts: [["", "Không chọn"], ...i.map((t) => [t.id, (t.code ? t.code + " · " : "") + t.title])] })}\n  <div class="full" id="stPrev">${stagePreview(t, n, a)}</div>\n  <div class="acts2">${o ? `<button type="button" class="ghost" data-act="unmanualAll">Bỏ đánh dấu tay ${o} việc</button>` : ""}<span class="sp"></span><button type="button" data-act="close">Đóng</button><button type="button" data-act="stageSave">Chỉ lưu giai đoạn</button><button type="button" class="pri" data-act="stageGo">Đánh dấu và lưu</button></div>`,
      ));
  }
  function delTasks(t) {
    const n = new Set(t.map((t) => t.id));
    (t.forEach((t) => N.del("tasks", t.id)),
      N.putMany(
        A.tasks
          .filter((t) => !n.has(t.id) && (t.deps || []).some((t) => n.has(t)))
          .map((t) => ({ c: "tasks", it: { ...t, deps: t.deps.filter((t) => !n.has(t)) } })),
      ));
  }
  // Đổi hạng mục trong hộp Giai đoạn hiện tại thì vẽ lại danh sách việc và phần xem trước
  t("#fm").addEventListener("change", (n) => {
    if (!xt || "stage" !== xt.k) return;
    const e = G(xt.it.id);
    if (!e) return;
    const a = t("#f_curPhase").value,
      s = "curPhase" === n.target.name ? "" : t("#f_curTask").value;
    "curPhase" === n.target.name ? formStage(e, a, s) : (t("#stPrev").innerHTML = stagePreview(e, a, s));
  });
  // Bộ lọc Giai đoạn, Áp dụng, Trạng thái ở các màn công việc
  document.addEventListener("change", (n) => {
    const e = { fst: "st", fap: "ap", fss: "ss" }[n.target.id];
    e && ((W[e] = n.target.value), render());
    const hf = { hp: "p", hty: "ty", hdone: "done", htask: "task" }[n.target.id];
    hf && ((hanFilt()[hf] = "checkbox" === n.target.type ? n.target.checked : n.target.value), render());
  });
  function cstat(t) {
    const n = A.payments.filter((n) => n.contractId === t.id),
      e = n.filter((t) => "Tạm ứng" === t.kind),
      a = n.filter((t) => "Tạm ứng" !== t.kind),
      s = (t) => "Đã duyệt" === t.status || "Đã chi" === t.status,
      o = {
        ps: n,
        advAll: v(e, (t) => t.net),
        advPaid: v(
          e.filter((t) => "Đã chi" === t.status),
          (t) => t.net,
        ),
        recovered: v(a.filter(s), (t) => t.recover),
        done: v(a.filter(s), (t) => t.approved),
        retained: v(a.filter(s), (t) => t.retention),
        paid: v(
          n.filter((t) => "Đã chi" === t.status),
          (t) => t.net,
        ),
        pending: n.filter((t) => "Đã chi" !== t.status).length,
      };
    return (
      (o.advOut = o.advPaid - o.recovered),
      (o.remain = (+t.value || 0) - o.done),
      (o.over = t.value > 0 && o.done > t.value),
      (o.gWarn = (t.guarantees || []).filter(
        (t) => "Đã hoàn trả" !== t.status && t.expiry && l(i(), t.expiry) <= 30,
      )),
      o
    );
  }
  function calcPay(t, n) {
    const e = p(n.approved) || p(n.amount);
    if ("Tạm ứng" === n.kind) return { approved: e, recover: 0, retention: 0, net: e };
    const a = A.payments.filter((e) => e.contractId === t.id && e.id !== n.id),
      s =
        v(
          a.filter((t) => "Tạm ứng" === t.kind),
          (t) => t.net,
        ) -
        v(
          a.filter((t) => "Tạm ứng" !== t.kind),
          (t) => t.recover,
        ),
      i = Math.min(Math.round((e * (u(t.recPct) || u(t.advPct))) / 100), Math.max(0, s)),
      o = Math.round((e * u(t.retPct)) / 100);
    return { approved: e, recover: i, retention: o, net: e - i - o };
  }
  function pfin(t) {
    const n = A.contracts.filter((n) => n.projectId === t.id),
      e = v(n, (t) => cstat(t).paid),
      a = A.cash.filter((n) => n.projectId === t.id),
      s = v(
        a.filter((t) => "Thu" === t.kind),
        (t) => t.amount,
      ),
      i = v(
        a.filter((t) => "Chi" === t.kind),
        (t) => t.amount,
      ),
      o = e + i,
      c = +t.budget || 0;
    return {
      cs: n,
      paid: e,
      thu: s,
      chiK: i,
      chi: o,
      budget: c,
      cvalue: v(n, (t) => t.value),
      over: c > 0 && o > c,
    };
  }
  function alerts(t) {
    const n = [],
      e = i();
    return (
      (t ? [G(t)].filter(Boolean) : A.projects.filter((t) => "Đóng" !== t.status)).forEach((t) => {
        const a = actual(t),
          s = planAt(t, e),
          i = pfin(t);
        (null != a &&
          null != s &&
          a < s - 10 &&
          n.push([2, `${t.name}: chậm ${Math.round(s - a)}% so với kế hoạch`, `p/${t.id}/tong-quan`]),
          i.over && n.push([3, `${t.name}: đã chi ${h(i.chi)} đ, vượt tổng mức đầu tư`, `p/${t.id}/thu-chi`]),
          A.contracts
            .filter((n) => n.projectId === t.id)
            .forEach((a) => {
              const s = cstat(a);
              (s.over &&
                n.push([
                  3,
                  `HĐ ${a.no || a.name}: giá trị được duyệt lũy kế ${h(s.done)} đ vượt giá trị hợp đồng`,
                  `p/${t.id}/hop-dong/${a.id}`,
                ]),
                s.gWarn.forEach((s) => {
                  const i = l(e, s.expiry);
                  n.push([
                    i < 0 ? 3 : 2,
                    `${s.type} ${s.no || ""} (HĐ ${a.no || a.name}) ${i < 0 ? "đã hết hạn " + -i + " ngày" : "hết hạn sau " + i + " ngày"}`,
                    `p/${t.id}/hop-dong/${a.id}`,
                  ]);
                }));
            }),
          K(t.id)
            .filter(X)
            .forEach((e) =>
              n.push([U(e) > 7 ? 2 : 1, `${e.title} – quá hạn ${U(e)} ngày (${t.name})`, "task:" + e.id]),
            ));
      }),
      n.sort((t, n) => n[0] - t[0])
    );
  }
  let Y = { v: "dash", pid: null, sub: "tong-quan", cid: null },
    W = { q: "", who: "", st: "", ap: "", ss: "" },
    J = new Date().getFullYear(),
    Z = new Date().getMonth();
  function parseHash() {
    const t = location.hash
      .slice(1)
      .split("/")
      .map((t) => {
        try {
          return decodeURIComponent(t);
        } catch (n) {
          return t;
        }
      });
    Y =
      "p" === t[0] && t[1]
        ? { v: "p", pid: t[1], sub: t[2] || "tong-quan", cid: t[3] || null }
        : { v: ["dash", "cal", "han", "io", "acc"].includes(t[0]) ? t[0] : "dash", pid: null, sub: "", cid: null };
  }
  function go(n) {
    (location.hash.slice(1) === n ? render() : (location.hash = n), t("#side").classList.remove("open"));
  }
  const tt = ["danh-sach", "kanban", "gantt", "lich"];
  function syncWho() {
    "p" === Y.v && tt.includes(Y.sub) && (W.who = Y.cid || "");
  }
  let nt = 0,
    et = !1;
  function updBack() {
    const n = t("#backBtn");
    n && (n.hidden = nt <= 0);
  }
  function renderTop() {
    t("#topnav").innerHTML = [
      ["dash", "Tổng quan"],
      ["cal", "Lịch"],
      ["han", "Hạn"],
      ["io", "Excel"],
      ["acc", "Tài khoản"],
    ]
      .map(([t, n]) => `<button data-go="${t}" aria-current="${Y.v === t}">${n}</button>`)
      .join("");
  }
  function renderSide() {
    const n = b(t("#pq") ? t("#pq").value : ""),
      a = A.projects
        .filter((t) => !n || b(t.name + t.code).includes(n))
        .sort(
          (t, n) =>
            ("Đóng" === t.status) - ("Đóng" === n.status) || String(t.code).localeCompare(String(n.code)),
        ),
      s = (t) =>
        `<button class="it ${Y.pid === t.id ? "on" : ""}" data-go="p/${e(t.id)}/tong-quan"><i style="background:${e(t.color || "#888")}"></i>${e(t.name)}</button>` +
        (Y.pid === t.id
          ? `<div class="sub">${M.map(([n, a]) => `<button class="it ${Y.sub === n ? "on" : ""}" data-go="p/${e(t.id)}/${n}">${a}</button>`).join("")}</div>`
          : ""),
      i = a.filter((t) => "Đóng" !== t.status),
      o = a.filter((t) => "Đóng" === t.status),
      c = `<button class="it ${"dash" === Y.v ? "on" : ""}" data-go="dash">▦ Tổng quan các dự án</button><button class="it ${"cal" === Y.v ? "on" : ""}" data-go="cal">▤ Lịch chung</button><button class="it ${"han" === Y.v ? "on" : ""}" data-go="han">⚑ Bảng hạn</button>\n   <h4 style="display:flex;align-items:center">Dự án <span style="flex:1"></span><button class="sm" style="background:var(--ac);border:0;color:#fff" data-act="newProj">+ Dự án</button></h4>\n   ${i.map(s).join("") || '<p class="hint" style="padding:0 8px">Chưa có dự án.</p>'}\n   ${o.length ? "<h4>Dự án đã đóng</h4>" + o.map(s).join("") : ""}`,
      r = t("#sideList");
    r
      ? (r.innerHTML = c)
      : (t("#side").innerHTML =
          `<input id="pq" type="search" placeholder="Tìm dự án…" aria-label="Tìm dự án"><div id="sideList">${c}</div>`);
  }
  function labelStack(t) {
    t.querySelectorAll("table.stack").forEach((t) => {
      const n = [...(t.tHead ? t.tHead.rows[0].cells : [])].map((t) => t.textContent);
      t.querySelectorAll("tbody tr").forEach((t) => {
        let e = 0;
        [...t.cells].forEach((t) => {
          (t.dataset.l || (t.dataset.l = n[e] || ""), (e += t.colSpan));
        });
      });
    });
  }
  function render() {
    if (!t("#login").hidden) return;
    (renderTop(), renderSide());
    const n = t("#main");
    if (!H && "cloud" === N.mode) return void (n.innerHTML = '<p class="mu">Đang tải dữ liệu…</p>');
    let e;
    if ("p" === Y.v) {
      const t = G(Y.pid);
      e = t
        ? (
            {
              "tong-quan": vPOver,
              "danh-sach": vList,
              kanban: vKanban,
              gantt: vGantt,
              lich: () => vCal(t.id),
              han: () => vHan(t),
              "thanh-vien": vMembers,
              "hop-dong": vContracts,
              "thu-chi": vCash,
              "tai-lieu": vDocs,
              "hoat-dong": vLog,
            }[Y.sub] || vPOver
          )(t)
        : '<div class="card"><p>Không tìm thấy dự án này (có thể đã bị xóa).</p><button data-go="dash">Về tổng quan</button></div>';
    } else e = { dash: vDash, cal: () => vCal(null), han: () => vHan(null), io: vIO, acc: vAcc }[Y.v]();
    const a = document.activeElement && document.activeElement.id,
      s = a && document.activeElement.selectionStart;
    if (((n.innerHTML = e), labelStack(n), a && t("#" + a) && n.contains(t("#" + a)))) {
      const n = t("#" + a);
      n.focus();
      try {
        n.setSelectionRange(s, s);
      } catch (t) {}
    }
  }
  addEventListener("hashchange", () => {
    (et ? ((nt = Math.max(0, nt - 1)), (et = !1)) : nt++,
      updBack(),
      parseHash(),
      syncWho(),
      render(),
      (t("#main").scrollTop = 0));
  });
  const at = (t, n) => `<span class="tag ${n || ""}">${e(t)}</span>`;
  function ring(t, n = 92, e = "#c8371e", a = "thực tế") {
    const s = n / 2 - 9,
      i = 2 * Math.PI * s,
      o = null == t ? 0 : t;
    return `<svg width="${n}" height="${n}" viewBox="0 0 ${n} ${n}" role="img" aria-label="Tiến độ thực tế ${Math.round(o)}%"><circle cx="${n / 2}" cy="${n / 2}" r="${s}" fill="none" stroke="var(--sf)" stroke-width="10"/><circle cx="${n / 2}" cy="${n / 2}" r="${s}" fill="none" stroke="${e}" stroke-width="10" stroke-dasharray="${(i * o) / 100} ${i}" transform="rotate(-90 ${n / 2} ${n / 2})" stroke-linecap="round"/><text x="50%" y="48%" text-anchor="middle" font-size="${n / 5}" font-weight="700" fill="currentColor">${null == t ? "—" : Math.round(o) + "%"}</text><text x="50%" y="66%" text-anchor="middle" font-size="10" fill="var(--mu)">${a}</text></svg>`;
  }
  const st = (t, n, e) =>
    `<div class="bar"><i style="width:${f(t || 0, 0, 100)}%;background:${n}"></i>${null != e ? `<u style="left:${f(e, 0, 100)}%"></u>` : ""}</div>`;
  function pcard(t, n) {
    const a = actual(t),
      s = planAt(t, i()),
      o = pfin(t),
      r = K(t.id),
      l = r.filter(X).length,
      d = null != a && null != s && a < s - 10,
      p = o.budget ? (o.chi / o.budget) * 100 : 0;
    return `<div class="card"><div class="pc" ${n ? "" : `data-go="p/${e(t.id)}/tong-quan"`}>\n   <div><div class="nm" style="border-left:5px solid ${e(t.color || "#888")};padding-left:8px">${e(t.name)}</div>\n    <div style="margin:6px 0;display:flex;gap:5px;flex-wrap:wrap">${at(t.status || "Kế hoạch", C[t.status || "Kế hoạch"])}${d ? at("Chậm trễ", "t-red") : ""}${o.over ? at("Vượt ngân sách", "t-red") : ""}</div>\n    <div class="lb">Mã ${e(t.code || "—")} · ${c(t.start) || "?"} → ${c(t.end) || "?"}${t.owner ? " · CĐT: " + e(t.owner) : ""}</div></div>\n   <div style="color:var(--ink)">${ring(a, n ? 96 : 88, t.color || "#c8371e")}</div>\n   <div><div class="lb">Tiến độ kế hoạch ${null == s ? "—" : Math.round(s) + "%"}</div>${st(s, "var(--bl)")}\n    <div class="lb">Tiến độ thực tế ${null == a ? "—" : Math.round(a) + "%"} ${d ? `<b class="r">· chậm ${Math.round(s - a)}%</b>` : ""}</div>${st(a, t.color || "var(--ac)", s)}\n    <div class="lb">Giải ngân ${o.budget ? p.toFixed(1) + "% tổng mức đầu tư" : "(chưa nhập tổng mức đầu tư)"}</div>${st(p, o.over ? "var(--ac2)" : "var(--ok)")}</div></div>\n   <div class="fin"><div><span class="lb">Tổng mức đầu tư</span><b>${h(o.budget)}</b></div><div><span class="lb">Đã thu (vốn cấp)</span><b>${h(o.thu)}</b></div><div><span class="lb">Đã chi</span><b class="${o.over ? "r" : ""}">${h(o.chi)}</b></div><div><span class="lb">Công việc</span><b>${r.filter((t) => "Hoàn thành" === t.status).length}/${r.filter(R).length}</b></div><div><span class="lb">Quá hạn</span><b class="${l ? "r" : ""}">${l}</b></div></div></div>`;
  }
  function alertList(t, n) {
    return t.length
      ? `<ul class="alert">${t
          .slice(0, n || 50)
          .map(
            (t) =>
              `<li data-${t[2].startsWith("task:") ? "task" : "go"}="${e(t[2].replace("task:", ""))}"><span class="${t[0] >= 3 ? "r" : 2 === t[0] ? "w" : ""}">${t[0] >= 3 ? "■" : 2 === t[0] ? "▲" : "●"}</span> ${e(t[1])}</li>`,
          )
          .join(
            "",
          )}</ul>${t.length > (n || 50) ? `<p class="hint">và ${t.length - n} cảnh báo khác</p>` : ""}`
      : '<p class="empty">Không có cảnh báo. Mọi thứ đang trong tầm kiểm soát.</p>';
  }
  const it = (t = "") =>
    `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><input id="fq" type="search" placeholder="Tìm công việc, hạng mục, ghi chú…" value="${e(W.q)}" style="flex:1 1 220px;width:auto"><select id="fw" style="width:auto">${["", ...people(Y.pid)].map((t) => `<option value="${e(t)}" ${t === W.who ? "selected" : ""}>${t ? e(t) : "Tất cả người làm"}</option>`).join("")}</select>${(() => {
      const n = G(Y.pid),
        a = (t, n, a) =>
          `<select id="${t}" style="width:auto">${a.map(([t, a]) => `<option value="${e(t)}" ${t === W[n] ? "selected" : ""}>${e(a)}</option>`).join("")}</select>`;
      return (
        a("fst", "st", [["", "Mọi giai đoạn"], ...STAGES.map((t) => [t, t])]) +
        a("fap", "ap", [
          ["", n && n.fund ? "Áp dụng: theo dự án (" + n.fund + ")" : "Áp dụng: tất cả"],
          ["*", "Áp dụng: tất cả"],
          ...FUNDS.map((t) => [t, "Áp dụng: " + t]),
        ]) +
        a("fss", "ss", [["", "Mọi trạng thái (ẩn việc Hủy)"], ...k.map((t) => [t, t])])
      );
    })()}${t}</div>`;
  function people(t) {
    const n = G(t),
      e = new Set();
    return (
      ((n && n.members) || []).forEach((t) => t.name && e.add(t.name)),
      A.tasks.filter((n) => !t || n.projectId === t).forEach((t) => t.assignee && e.add(t.assignee)),
      [...e]
    );
  }
  const ot = (t, a) => {
      const s = G(t),
        i = "*" === W.ap ? "" : W.ap || (s && s.fund) || "";
      return A.tasks.filter(
        (n) =>
          (!t || n.projectId === t) &&
          (!W.who || n.assignee === W.who) &&
          (!W.q ||
            b(
              [
                n.title,
                n.phase,
                n.notes,
                n.code,
                n.assignee,
                n.agency,
                n.legalBasis,
                n.legalDeadline,
                n.docs,
                stageOf(n),
              ].join(" "),
            ).includes(b(W.q))) &&
          (!W.st || stageOf(n) === W.st) &&
          appliesOK(n, i) &&
          (W.ss ? (n.status || "Chưa làm") === W.ss : a || "Hủy" !== n.status),
      );
    },
    ct = (t, n, a) =>
      `<div class="ph"><h1>${e(n)}<div class="lb" style="font-weight:400;font-size:13px">${e(t.name)}</div></h1><div class="acts">${a || ""}</div></div>`;
  function vDash() {
    if (!A.projects.length)
      return '<div class="card" style="max-width:640px"><h2>Bắt đầu dự án đầu tiên</h2><p>Tạo dự án và chọn <b>dùng khung công việc mẫu của Ban QLDA</b> để có sẵn các bước từ chuẩn bị dự án đến quyết toán. Hoặc nhập cả dự án, hợp đồng, thanh toán từ file Excel.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="pri" data-act="newProj">+ Tạo dự án</button><button data-go="io">Nhập từ Excel</button></div></div>';
    const t = A.projects.filter((t) => "Đóng" !== t.status),
      n = alerts(null),
      e = A.tasks.filter((t) => X(t) && G(t.projectId) && "Đóng" !== G(t.projectId).status).length,
      a = v(A.contracts, (t) => cstat(t).gWarn.length),
      s = v(t, (t) => t.budget),
      i = v(t, (t) => pfin(t).chi);
    return `<div class="ph"><h1>Tổng quan các dự án</h1><div class="acts"><button class="pri" data-act="newProj">+ Dự án</button></div></div>\n  <div class="kpi"><div><b>${t.length}</b><span>Dự án đang theo dõi</span></div><div><b class="${e ? "r" : ""}">${e}</b><span>Công việc quá hạn</span></div><div><b class="${a ? "w" : ""}">${a}</b><span>Bảo lãnh hết hạn trong 30 ngày</span></div><div><b>${s ? ((i / s) * 100).toFixed(1) + "%" : "—"}</b><span>Giải ngân / tổng mức đầu tư</span></div></div>\n  ${mt(null)}\n  ${hanCard(null)}\n  <div class="card"><h2>Cần chú ý <span class="tag ${n.length ? "t-red" : "t-grn"}">${n.length}</span></h2>${alertList(n, 12)}</div>\n  ${A.projects
      .slice()
      .sort((t, n) => ("Đóng" === t.status) - ("Đóng" === n.status))
      .map((t) => pcard(t))
      .join("")}`;
  }
  function donut(t) {
    const n = t.length || 1,
      e = 2 * Math.PI * 38;
    let a = 0;
    return `<svg viewBox="0 0 100 100" width="120" height="120" role="img" aria-label="Công việc theo trạng thái"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--sf)" stroke-width="18"/>${k
      .map((s) => {
        const i = t.filter((t) => (t.status || "Chưa làm") === s).length,
          o = `<circle cx="50" cy="50" r="38" fill="none" stroke="${w[s]}" stroke-width="18" stroke-dasharray="${(e * i) / n} ${e}" stroke-dashoffset="${-a}" transform="rotate(-90 50 50)"/>`;
        return ((a += (e * i) / n), i ? o : "");
      })
      .join(
        "",
      )}<text x="50" y="55" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${t.length}</text></svg>`;
  }
  function burn(t) {
    const n = K(t.id).filter(R),
      a =
        t.start ||
        n
          .map((t) => t.start)
          .filter(Boolean)
          .sort()[0],
      s =
        t.end ||
        n
          .map((t) => t.due)
          .filter(Boolean)
          .sort()
          .pop();
    if (!a || !s || s <= a)
      return '<p class="empty">Nhập ngày bắt đầu, kết thúc cho dự án và công việc để vẽ biểu đồ.</p>';
    const o = 200,
      r = l(a, s),
      h = (t) => 600 * f(l(a, t) / r, 0, 1),
      p = (t) => o - (t / 100) * o,
      u = i(),
      g = [];
    for (let n = 0; n <= 40; n++) {
      const e = d(a, Math.round((r * n) / 40));
      g.push(h(e).toFixed(1) + "," + p(planAt(t, e) || 0).toFixed(1));
    }
    const m = [],
      v = u < s ? u : s;
    if (u >= a) {
      const e = Math.max(1, Math.ceil(l(a, v) / 30));
      for (let t = a; t < v; t = d(t, e)) {
        const e = n.length
          ? (n.filter((n) => "Hoàn thành" === n.status && n.doneDate && n.doneDate <= t).length / n.length) *
            100
          : 0;
        m.push(h(t).toFixed(1) + "," + p(e).toFixed(1));
      }
      m.push(h(v).toFixed(1) + "," + p(actual(t) || 0).toFixed(1));
    }
    return `<svg viewBox="0 0 600 200" preserveAspectRatio="none" style="width:100%;height:190px;display:block;border-left:1px solid var(--ln);border-bottom:1px solid var(--ln)">${[25, 50, 75].map((t) => `<line x1="0" x2="600" y1="${p(t)}" y2="${p(t)}" stroke="var(--ln)" stroke-width="1"/>`).join("")}<polyline points="${g.join(" ")}" fill="none" stroke="var(--bl)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>${m.length ? `<polyline points="${m.join(" ")}" fill="none" stroke="${e(t.color || "#c8371e")}" stroke-width="3" vector-effect="non-scaling-stroke"/>` : ""}${u > a && u < s ? `<line x1="${h(u)}" x2="${h(u)}" y1="0" y2="200" stroke="var(--mu)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>` : ""}</svg>\n  <div style="display:flex;justify-content:space-between" class="lb"><span>${c(a)}</span><span><b style="color:var(--bl)">━</b> Kế hoạch &nbsp; <b style="color:${e(t.color || "#c8371e")}">━</b> Thực tế &nbsp; ┆ hôm nay</span><span>${c(s)}</span></div>`;
  }
  function memberStats(t) {
    const n = K(t.id),
      e = people(t.id);
    return (
      n.some((t) => !t.assignee) && e.push(""),
      e.map((e) => {
        const a = n.filter((t) => (t.assignee || "") === e),
          s = (t.members || []).find((t) => t.name === e) || {};
        return {
          n: e || "(chưa giao)",
          role: s.role || "",
          phone: s.phone || "",
          total: a.filter(R).length,
          todo: a.filter((t) => "Chưa làm" === t.status || !t.status).length,
          doing: a.filter((t) => "Đang làm" === t.status).length,
          late: a.filter(X).length,
          wait: a.filter((t) => "Chờ duyệt" === t.status).length,
          done: a.filter((t) => "Hoàn thành" === t.status).length,
          dlate: a.filter(Q).length,
          pause: a.filter((t) => "Tạm dừng" === t.status).length,
          imp: a.filter((t) => t.important && "Hoàn thành" !== t.status).length,
        };
      })
    );
  }
  function memberTable(t, n) {
    const a = memberStats(t);
    if (!a.length) return '<p class="empty">Chưa có thành viên. Bấm “Sửa dự án” để thêm.</p>';
    const s = (t, n) => `<td class="n ${t && n ? n : ""}">${t}</td>`;
    return `<div class="scroll"><table class="stack"><thead><tr><th>Thành viên</th>${n ? "<th>Vai trò</th><th>Điện thoại</th>" : ""}<th class="n">Công việc</th><th class="n">Chưa làm</th><th class="n">Đang làm</th><th class="n">Quá hạn</th><th class="n">Chờ duyệt</th><th class="n">Hoàn thành</th><th class="n">HT quá hạn</th><th class="n">Tạm dừng</th><th class="n">Quan trọng</th></tr></thead><tbody>${a.map((t) => `<tr class="cl" data-who="${e("(chưa giao)" === t.n ? "" : t.n)}"><td><b>${e(t.n)}</b></td>${n ? `<td>${e(t.role)}</td><td>${t.phone ? `<a href="tel:${e(t.phone)}">${e(t.phone)}</a>` : ""}</td>` : ""}${s(t.total)}${s(t.todo)}${s(t.doing)}${s(t.late, "r")}${s(t.wait)}${s(t.done)}${s(t.dlate, "w")}${s(t.pause)}${s(t.imp, "r")}</tr>`).join("")}</tbody></table></div>`;
  }
  function vPOver(t) {
    const n = K(t.id),
      a = alerts(t.id),
      s = pfin(t),
      i = (t) => n.filter((n) => (n.status || "Chưa làm") === t).length;
    return `<div class="ph"><h1>${e(t.name)}</h1><div class="acts"><button data-act="stage">Giai đoạn hiện tại</button><button data-act="editProj">Sửa dự án</button><button class="pri" data-act="newTask">+ Công việc</button></div></div>\n  ${pcard(t, !0)}\n  ${stageCard(t)}\n  <div class="grid">\n   <div class="card"><h2>Công việc theo trạng thái</h2><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;color:var(--ink)">${donut(n)}<div style="font-size:13px;display:grid;gap:2px">${k.map((t) => `<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${w[t]};margin-right:6px"></i>${t} <b>${i(t)}</b> <span class="mu">(${$(i(t), n.length)}%)</span></span>`).join("")}</div></div>\n    <div class="kpi" style="margin:12px 0 0;grid-template-columns:repeat(4,minmax(0,1fr))"><div><b class="r">${n.filter(X).length}</b><span>Quá hạn</span></div><div><b class="w">${n.filter(Q).length}</b><span>HT quá hạn</span></div><div><b>${i("Tạm dừng")}</b><span>Tạm dừng</span></div><div><b>${n.filter((t) => t.important && "Hoàn thành" !== t.status).length}</b><span>Quan trọng</span></div></div></div>\n   <div class="card"><h2>Tiến độ kế hoạch và thực tế</h2>${burn(t)}</div>\n  </div>\n  <div style="margin-top:12px">${mt(t.id)}</div>\n  ${hanCard(t.id)}\n  <div class="card"><h2>Cảnh báo <span class="tag ${a.length ? "t-red" : "t-grn"}">${a.length}</span></h2>${alertList(a, 10)}</div>\n  <div class="card"><h2>Thành viên<span class="sp"></span><button class="sm" data-go="p/${e(t.id)}/thanh-vien">Chi tiết</button></h2>${memberTable(t)}</div>\n  <div class="card"><h2>Hợp đồng<span class="sp"></span><button class="sm" data-go="p/${e(t.id)}/hop-dong">Chi tiết</button></h2>${contractTable(s.cs, !0)}</div>`;
  }
  function taskRow(t) {
    const n = X(t),
      a = z(t);
    return `<div class="row ${"Hoàn thành" === t.status ? "done" : ""}" data-task="${e(t.id)}"><button class="ck" data-act="toggle" data-id="${e(t.id)}" aria-label="Đánh dấu hoàn thành">${"Hoàn thành" === t.status ? "✓" : ""}</button>\n   <span class="tt">${t.important ? '<b class="r">★</b> ' : ""}${e(t.title)}${t.code ? ` <span class="mu">· ${e(t.code)}</span>` : ""}${stageShort(stageOf(t)) ? ` <span class="tag" title="${e(stageOf(t))}">GĐ ${stageShort(stageOf(t))}</span>` : ""}${t.legalDeadline ? `<br><span class="lb">Thời hạn luật: ${e(t.legalDeadline)}</span>` : ""}${a.length ? ` <span class="w" title="Chờ: ${e(a.map((t) => t.title).join(", "))}">⚠ chờ ${a.length} việc trước</span>` : ""}</span>\n   ${at(t.status || "Chưa làm", T[t.status || "Chưa làm"])}${t.stageMark && "Hoàn thành" === t.status ? at("theo giai đoạn " + t.stageMark.slice(0, 5)) : ""}${t.manual ? '<span class="lb" title="Đã sửa tay: đổi giai đoạn không ghi đè">✎</span>' : ""}${n ? at("Quá hạn " + U(t) + " ngày", "t-red") : ""}${Q(t) ? at("HT trễ " + l(t.due, t.doneDate) + " ngày", "t-yel") : ""}\n   ${"Hoàn thành" !== t.status && F(t) > 0 ? at(F(t) + "%", "t-grn") : ""}${t.due ? `<span class="lb">${"Hoàn thành" === t.status && t.doneDate ? "HT " + r(t.doneDate) : "Hạn " + r(t.due)}</span>` : ""}<span class="lb" style="min-width:90px;text-align:right">${e(t.assignee || "")}</span></div>`;
  }
  function vList(t) {
    const n = ot(t.id),
      a = {};
    n.forEach((t) => (a[t.phase || ""] = a[t.phase || ""] || []).push(t));
    const s = Object.keys(a).sort((t, n) =>
      "" === t ? -1 : "" === n ? 1 : t.localeCompare(n, "vi", { numeric: !0 }),
    );
    return (
      ct(
        t,
        "Danh sách công việc",
        `${(() => {
          const n = K(t.id).filter((t) => "Hủy" === t.status).length;
          return n ? `<button data-act="delCancel">Xóa ${n} việc đã hủy</button>` : "";
        })()}<button data-act="stage">Giai đoạn hiện tại${+t.curPhase ? ": " + +t.curPhase : ""}</button><button class="pri" data-act="newTask">+ Công việc</button>`,
      ) +
      (() => {
        const n = dupCodes(t.id);
        return n.length
          ? `<div class="card"><b class="r">Mã công việc bị trùng:</b> ${n.map(([t, n]) => `${e(t)} (${n.length} việc: ${n.map((t) => e(t.title)).join("; ")})`).join(" · ")}. Mở từng việc để sửa mã.</div>`
          : "";
      })() +
      it() +
      (n.length
        ? `<div class="card list" style="padding:6px 12px">${s
            .map(
              (t) =>
                `<div class="grp">${e(t || "Không thuộc hạng mục nào")} <span class="mu" style="font-weight:400">(${a[t].length})</span><span style="flex:1"></span><button class="sm" data-act="newTask" data-phase="${e(t)}">+ Thêm</button></div>${a[
                  t
                ]
                  .sort(
                    (t, n) =>
                      (t.code && n.code ? cmpCode(t.code, n.code) : 0) ||
                      (t.start || t.due || "9").localeCompare(n.start || n.due || "9"),
                  )
                  .map(taskRow)
                  .join("")}`,
            )
            .join("")}</div>`
        : '<div class="card empty">Chưa có công việc phù hợp.</div>')
    );
  }
  function kcard(t, n) {
    const a = k.indexOf(t.status || "Chưa làm");
    return `<div class="tk" draggable="true" data-task="${e(t.id)}" style="--c:${e(O(t.projectId))}"><b>${t.important ? '<span class="r">★</span> ' : ""}${e(t.title)}</b>\n  <div class="m">${n ? `<span>${e(V(t.projectId))}</span>` : ""}${t.phase ? `<span>${e(t.phase)}</span>` : ""}</div>\n  <div class="m" style="margin-top:4px">${t.assignee ? at(t.assignee) : ""}${X(t) ? at("Quá hạn " + U(t) + " ngày", "t-red") : t.due ? `<span>Hạn ${r(t.due)}</span>` : ""}${F(t) && "Hoàn thành" !== t.status ? at(F(t) + "%", "t-grn") : ""}</div>\n  <div class="mv">${a > 0 && a < 4 ? `<button class="sm" data-act="mv" data-d="-1" data-id="${e(t.id)}" aria-label="Lùi trạng thái">◀</button>` : ""}${a < 3 ? `<button class="sm" data-act="mv" data-d="1" data-id="${e(t.id)}">${k[a + 1]} ▶</button>` : ""}</div></div>`;
  }
  function vKanban(t) {
    const n = ot(t.id, !0);
    return (
      ct(t, "Kanban", '<button class="pri" data-act="newTask">+ Công việc</button>') +
      it() +
      `<div class="kb">${k
        .map((t) => {
          const e = n
            .filter((n) => (n.status || "Chưa làm") === t)
            .sort((t, n) => (t.due || "9").localeCompare(n.due || "9"));
          return `<div class="col" data-st="${t}"><h3><span>${t}</span><span class="mu">${e.length}</span></h3>${e.map((t) => kcard(t)).join("") || '<p class="empty">Kéo thẻ vào đây</p>'}</div>`;
        })
        .join(
          "",
        )}</div>\n    <p class="hint">Máy tính: kéo thả thẻ giữa các cột. Điện thoại: bấm nút ▶ trên thẻ.</p>`
    );
  }
  function vGantt(t) {
    const n = ot(t.id).filter((t) => t.start || t.due);
    if (!n.length)
      return (
        ct(t, "Gantt") +
        '<div class="card empty">Nhập ngày bắt đầu và hạn cho công việc để xem sơ đồ Gantt.</div>'
      );
    let a = [t.start, ...n.map((t) => t.start || t.due)].filter(Boolean).sort()[0],
      h = [t.end, ...n.map((t) => t.due || t.start)].filter(Boolean).sort().pop();
    ((a = d(a, -3)), (h = d(h, 5)));
    const p = Math.max(1, l(a, h)),
      u = (t) => f((l(a, t) / p) * 100, 0, 100),
      g = [],
      m = p > 100;
    let v = o(a);
    for (v.setDate(1), m || (v = o(a)); s(v) <= h;) {
      const t = s(v);
      (t >= a &&
        g.push(
          `<span style="left:${u(t)}%">${m ? "T" + (v.getMonth() + 1) + (0 === v.getMonth() ? "/" + v.getFullYear() : "") : r(t)}</span>`,
        ),
        m ? v.setMonth(v.getMonth() + 1) : v.setDate(v.getDate() + 7));
    }
    const $ = {};
    n.forEach((t) => ($[t.phase || ""] = $[t.phase || ""] || []).push(t));
    const b = i(),
      y = b >= a && b <= h ? `<s style="left:${u(b)}%"></s>` : "",
      k = (t) => {
        const n = t.start || t.due,
          a = t.due || t.start,
          s =
            "Hoàn thành" === t.status
              ? "var(--ok)"
              : X(t)
                ? "var(--ac2)"
                : "Hủy" === t.status || "Tạm dừng" === t.status
                  ? "#9a948b"
                  : "var(--bl)";
        return `<div class="gr"><div class="gl" data-task="${e(t.id)}" title="${e(t.title)}">${z(t).length ? '<span class="w">⚠</span> ' : ""}${e(t.title)}</div><div class="gb">${y}<i data-task="${e(t.id)}" title="${e(t.title)}: ${c(n)} → ${c(a)} · ${F(t)}%" style="left:${u(n)}%;width:${Math.max(0.6, u(d(a, 1)) - u(n))}%;background:${s}"><b style="width:${F(t)}%"></b></i></div></div>`;
      };
    return (
      ct(t, "Sơ đồ Gantt", '<button class="pri" data-act="newTask">+ Công việc</button>') +
      it() +
      `<div class="card scroll" style="padding:8px"><div class="gt"><div class="gr"><div class="gl lb">Công việc</div><div class="ticks">${g.join("")}</div></div>\n    ${Object.keys(
        $,
      )
        .sort((t, n) => t.localeCompare(n, "vi", { numeric: !0 }))
        .map(
          (t) =>
            `<div class="gr gh"><div class="gl">${e(t || "Không thuộc hạng mục")}</div><div class="gb">${y}</div></div>${$[
              t
            ]
              .sort((t, n) => (t.start || t.due).localeCompare(n.start || n.due))
              .map(k)
              .join("")}`,
        )
        .join(
          "",
        )}</div></div>\n    <p class="hint">Xanh dương: đang làm · Xanh lá: hoàn thành · Đỏ: quá hạn · Phần sẫm trong thanh là % đã làm · ⚠ việc trước nó chưa xong · Vạch đỏ dọc: hôm nay. Bấm vào thanh để sửa ngày.</p>`
    );
  }
  function vCal(t) {
    const n = (new Date(J, Z, 1).getDay() + 6) % 7,
      a = new Date(J, Z, 1 - n),
      o = i(),
      c = ot(t),
      r = [];
    A.contracts
      .filter((n) => !t || n.projectId === t)
      .forEach((t) =>
        (t.guarantees || []).forEach(
          (n) => n.expiry && "Đã hoàn trả" !== n.status && r.push({ d: n.expiry, c: t, g: n }),
        ),
      );
    let l = "";
    for (let n = 0; n < 42; n++) {
      const i = new Date(a.getFullYear(), a.getMonth(), a.getDate() + n),
        d = s(i);
      l += `<div class="d${i.getMonth() !== Z ? " o" : ""}${d === o ? " td" : ""}" data-day="${d}"><s>${i.getDate()}</s>${ht(
        t,
      )
        .filter((t) => t.date === d)
        .sort((t, n) => (t.time || "").localeCompare(n.time || ""))
        .map(
          (t) =>
            `<span class="c" data-appt="${e(t.id)}" style="--c:var(--bl);font-weight:600${t.done ? ";text-decoration:line-through" : ""}">${t.time ? e(t.time) + " " : ""}${e(t.title)}</span>`,
        )
        .join("")}${c
        .filter((t) => t.due === d)
        .map(
          (t) =>
            `<span class="c" data-task="${e(t.id)}" style="--c:${X(t) ? "var(--ac2)" : e(O(t.projectId))}${"Hoàn thành" === t.status ? ";text-decoration:line-through" : ""}">${e(t.title)}</span>`,
        )
        .join("")}${r
        .filter((t) => t.d === d)
        .map(
          (t) =>
            `<span class="c" data-go="p/${e(t.c.projectId)}/hop-dong/${e(t.c.id)}" style="--c:var(--wa)">Hết hạn BL: ${e(t.c.no || t.c.name)}</span>`,
        )
        .join("")}</div>`;
    }
    return (
      `<div class="ph"><h1>${t ? "Lịch" : "Lịch chung các dự án"}${t ? `<div class="lb" style="font-weight:400;font-size:13px">${e(V(t))}</div>` : ""}</h1><div class="acts"><button class="pri" data-act="pasteAppt">Dán lịch hẹn</button><button data-act="cal" data-d="-1" aria-label="Tháng trước">◀</button><button data-act="calNow">Tháng ${Z + 1}/${J}</button><button data-act="cal" data-d="1" aria-label="Tháng sau">▶</button></div></div>` +
      it() +
      `<div class="cal">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((t) => `<div class="dw">${t}</div>`).join("")}${l}</div><p class="hint">Chữ đậm viền xanh là lịch hẹn; công việc hiện theo ngày hạn; màu vàng là ngày hết hạn bảo lãnh. Bấm vào ngày trống để thêm việc.</p>`
    );
  }
  function vMembers(t) {
    return (
      ct(t, "Thành viên", '<button data-act="editProj">Sửa danh sách thành viên</button>') +
      `<div class="card">${memberTable(t, !0)}<p class="hint">Bấm vào một người để xem danh sách việc của người đó.</p></div>`
    );
  }
  function contractTable(t, n) {
    if (!t.length) return '<p class="empty">Chưa có hợp đồng.</p>';
    const a = t.map((t) => [t, cstat(t)]);
    return `<div class="scroll"><table class="stack"><thead><tr><th>Gói thầu / nhà thầu</th><th>Số HĐ</th><th class="n">Giá trị HĐ</th>${n ? "" : '<th class="n">Tạm ứng đã chi</th><th class="n">Đã thu hồi TƯ</th>'}<th class="n">KL được duyệt lũy kế</th>${n ? "" : '<th class="n">Giữ lại BH</th>'}<th class="n">Đã thực trả</th><th class="n">Còn lại</th><th>Tình trạng</th></tr></thead><tbody>\n   ${a
      .map(([t, a]) => {
        const s = a.ps
          .slice()
          .sort((t, n) => ("Tạm ứng" === n.kind ? 0 : n.no) - ("Tạm ứng" === t.kind ? 0 : t.no))[0];
        return `<tr class="cl" data-go="p/${e(t.projectId)}/hop-dong/${e(t.id)}"><td><b>${e(t.pkg ? t.pkg + " · " : "")}${e(t.name)}</b><div class="lb">${e(t.contractor || "")}</div></td><td>${e(t.no || "")}</td><td class="n">${h(t.value)}</td>${n ? "" : `<td class="n">${h(a.advPaid)}</td><td class="n">${h(a.recovered)}</td>`}<td class="n ${a.over ? "r" : ""}">${h(a.done)}<div class="lb">${$(a.done, t.value)}%</div></td>${n ? "" : `<td class="n">${h(a.retained)}</td>`}<td class="n">${h(a.paid)}</td><td class="n ${a.remain < 0 ? "r" : ""}">${h(a.remain)}</td><td>${a.over ? at("Vượt giá trị HĐ", "t-red") + " " : ""}${a.gWarn.length ? at("BL sắp/đã hết hạn", "t-yel") + " " : ""}${s ? at(("Tạm ứng" === s.kind ? "Tạm ứng" : "Đợt " + s.no) + " · " + s.status, j[s.status]) : ""}</td></tr>`;
      })
      .join(
        "",
      )}</tbody>\n   ${n ? "" : `<tfoot><tr><td data-l="">Tổng</td><td></td><td class="n" data-l="Giá trị HĐ">${h(v(t, (t) => t.value))}</td><td class="n" data-l="Tạm ứng đã chi">${h(v(a, (t) => t[1].advPaid))}</td><td class="n" data-l="Đã thu hồi TƯ">${h(v(a, (t) => t[1].recovered))}</td><td class="n" data-l="KL lũy kế">${h(v(a, (t) => t[1].done))}</td><td class="n" data-l="Giữ lại BH">${h(v(a, (t) => t[1].retained))}</td><td class="n" data-l="Đã thực trả">${h(v(a, (t) => t[1].paid))}</td><td class="n" data-l="Còn lại">${h(v(a, (t) => t[1].remain))}</td><td></td></tr></tfoot>`}</table></div>`;
  }
  function vContracts(t) {
    if (Y.cid) {
      const n = q(Y.cid);
      if (n) return vContract(t, n);
    }
    const n = A.contracts.filter((n) => n.projectId === t.id),
      e = pfin(t),
      a = n.map(cstat);
    return (
      ct(t, "Hợp đồng và thanh toán", '<button class="pri" data-act="newContract">+ Hợp đồng</button>') +
      `<div class="kpi"><div><b>${h(e.cvalue)}</b><span>Tổng giá trị hợp đồng</span></div><div><b>${h(v(a, (t) => t.done))}</b><span>KL được duyệt lũy kế</span></div><div><b>${h(e.paid)}</b><span>Đã thực trả cho nhà thầu</span></div><div><b>${h(v(a, (t) => t.advOut))}</b><span>Tạm ứng chưa thu hồi</span></div></div>\n    <div class="card">${contractTable(n)}</div><p class="hint">Bấm vào một hợp đồng để xem bảo lãnh, các đợt thanh toán và tài liệu.</p>`
    );
  }
  function vContract(t, n) {
    const a = cstat(n),
      s = a.ps
        .slice()
        .sort((t, n) => ("Tạm ứng" === t.kind ? -1 : 0) - ("Tạm ứng" === n.kind ? -1 : 0) || t.no - n.no),
      o = n.guarantees || [];
    return `<div class="ph"><h1>${e(n.pkg ? n.pkg + " · " : "")}${e(n.name)}<div class="lb" style="font-weight:400;font-size:13px">${e(n.contractor || "")} · HĐ số ${e(n.no || "—")}${n.signDate ? " ký " + c(n.signDate) : ""} · <a href="#p/${e(t.id)}/hop-dong">← Tất cả hợp đồng</a></div></h1><div class="acts"><button data-act="editContract" data-id="${e(n.id)}">Sửa hợp đồng</button><button data-act="newPay" data-id="${e(n.id)}" data-kind="Tạm ứng">+ Tạm ứng</button><button class="pri" data-act="newPay" data-id="${e(n.id)}" data-kind="Thanh toán">+ Đợt thanh toán</button></div></div>\n  <div class="kpi"><div><b>${h(n.value)}</b><span>Giá trị hợp đồng${n.estimate ? " · giá gói thầu " + h(n.estimate) : ""}</span></div><div><b class="${a.over ? "r" : ""}">${h(a.done)}</b><span>KL được duyệt lũy kế (${$(a.done, n.value)}%)</span></div><div><b>${h(a.paid)}</b><span>Đã thực trả</span></div><div><b class="${a.remain < 0 ? "r" : ""}">${h(a.remain)}</b><span>Giá trị HĐ còn lại</span></div><div><b>${h(a.advOut)}</b><span>Tạm ứng chưa thu hồi (đã ứng ${h(a.advPaid)})</span></div><div><b>${h(a.retained)}</b><span>Đang giữ lại bảo hành (${u(n.retPct)}%)</span></div></div>\n  ${a.over ? `<div class="card" style="border-color:var(--ac2)"><b class="r">Cảnh báo:</b> giá trị được duyệt lũy kế vượt giá trị hợp đồng ${h(a.done - n.value)} đ. Kiểm tra phụ lục hợp đồng hoặc hồ sơ thanh toán.</div>` : ""}\n  <div class="card"><h2>Các đợt thanh toán</h2>${s.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Đợt</th><th>Ngày ĐN</th><th>Số hồ sơ</th><th class="n">Giá trị đề nghị</th><th class="n">Được duyệt</th><th class="n">Thu hồi TƯ</th><th class="n">Giữ lại BH</th><th class="n">Thực trả</th><th>Trạng thái</th><th></th></tr></thead><tbody>\n   ${s.map((t) => `<tr class="cl" data-pay="${e(t.id)}"><td><b>${"Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + e(t.no)}</b></td><td>${c(t.reqDate)}</td><td>${e(t.docNo || "")}</td><td class="n">${h(t.amount)}</td><td class="n">${h(t.approved)}</td><td class="n">${h(t.recover)}</td><td class="n">${h(t.retention)}</td><td class="n"><b>${h(t.net)}</b></td><td>${at(t.status, j[t.status])}${t.paidDate ? `<div class="lb">chi ${c(t.paidDate)}</div>` : ""}</td><td>${"Đề nghị" === t.status ? `<button class="sm" data-act="payStep" data-id="${e(t.id)}">Duyệt</button>` : "Đã duyệt" === t.status ? `<button class="sm" data-act="payStep" data-id="${e(t.id)}">Đã chi</button>` : ""}</td></tr>`).join("")}</tbody>\n   <tfoot><tr><td>Cộng</td><td></td><td></td><td class="n" data-l="Đề nghị">${h(v(s, (t) => t.amount))}</td><td class="n" data-l="Được duyệt">${h(v(s, (t) => t.approved))}</td><td class="n" data-l="Thu hồi TƯ">${h(v(s, (t) => t.recover))}</td><td class="n" data-l="Giữ lại BH">${h(v(s, (t) => t.retention))}</td><td class="n" data-l="Thực trả">${h(v(s, (t) => t.net))}</td><td></td><td></td></tr></tfoot></table></div>` : '<p class="empty">Chưa có đợt thanh toán nào.</p>'}</div>\n  <div class="card"><h2>Bảo lãnh</h2>${
      o.length
        ? `<div class="scroll"><table class="stack"><thead><tr><th>Loại</th><th>Số</th><th>Ngân hàng</th><th class="n">Giá trị</th><th>Phát hành</th><th>Hết hạn</th><th>Tình trạng</th></tr></thead><tbody>${o
            .map((t) => {
              const n = t.expiry ? l(i(), t.expiry) : null;
              return `<tr><td>${e(t.type)}</td><td>${e(t.no)}</td><td>${e(t.bank)}</td><td class="n">${h(t.value)}</td><td>${c(t.issue)}</td><td class="${null != n && n <= 30 && "Đã hoàn trả" !== t.status ? "r" : ""}">${c(t.expiry)}${null != n && "Đã hoàn trả" !== t.status ? `<div class="lb">${n < 0 ? "đã hết hạn " + -n + " ngày" : "còn " + n + " ngày"}</div>` : ""}</td><td>${at(t.status || "Còn hiệu lực", "Đã hoàn trả" === t.status ? "t-gry" : "t-grn")}</td></tr>`;
            })
            .join("")}</tbody></table></div>`
        : '<p class="empty">Chưa nhập bảo lãnh. Bấm “Sửa hợp đồng” để thêm.</p>'
    }</div>\n  <div class="card"><h2>Tài liệu</h2>${linkView(n.links)}<h2 style="margin-top:12px">Trao đổi</h2>${cmtView(n.comments)}</div>`;
  }
  function vCash(t) {
    const n = pfin(t),
      a = A.cash.filter((n) => n.projectId === t.id),
      s = A.payments.filter((n) => n.projectId === t.id && "Đã chi" === n.status),
      o = [
        ...a.map((t) => ({
          d: t.date,
          k: t.kind,
          no: t.docNo,
          ct: t.category || "",
          desc: t.desc,
          a: +t.amount || 0,
          ref: "cash",
          id: t.id,
        })),
        ...s.map((t) => {
          const n = q(t.contractId) || {};
          return {
            d: t.paidDate || t.reqDate,
            k: "Chi",
            no: t.docNo || "",
            ct: "Thanh toán hợp đồng",
            desc: `${"Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + t.no} – HĐ ${n.no || n.name || ""} ${n.contractor ? "(" + n.contractor + ")" : ""}`,
            a: +t.net || 0,
            ref: "pay",
            id: t.id,
          };
        }),
      ].sort((t, n) => (n.d || "").localeCompare(t.d || "")),
      r = {};
    o.filter((t) => "Chi" === t.k).forEach((t) => (r[t.ct || "Khác"] = (r[t.ct || "Khác"] || 0) + t.a));
    const l = Math.max(1, ...Object.values(r));
    return (
      ct(
        t,
        "Thu chi dự án",
        '<button data-act="newCash" data-kind="Thu">+ Phiếu thu</button><button class="pri" data-act="newCash" data-kind="Chi">+ Phiếu chi</button>',
      ) +
      `<div class="kpi"><div><b>${h(n.budget)}</b><span>Tổng mức đầu tư</span></div><div><b>${h(n.thu)}</b><span>Tổng thu (vốn cấp)</span></div><div><b class="${n.over ? "r" : ""}">${h(n.chi)}</b><span>Tổng chi (${n.budget ? ((n.chi / n.budget) * 100).toFixed(1) + "% TMĐT" : "—"})</span></div><div><b class="${n.budget - n.chi < 0 ? "r" : ""}">${h(n.budget - n.chi)}</b><span>Ngân sách còn lại</span></div><div><b class="${n.thu - n.chi < 0 ? "w" : ""}">${h(n.thu - n.chi)}</b><span>Số dư vốn (thu − chi)</span></div></div>\n    <div class="grid"><div class="card"><h2>Chi theo khoản mục</h2>${
        Object.keys(r).length
          ? Object.entries(r)
              .sort((t, n) => n[1] - t[1])
              .map(
                ([t, n]) =>
                  `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;font-size:13px"><span>${e(t)}</span><b class="n">${h(n)}</b></div>${st((n / l) * 100, "var(--ac)")}`,
              )
              .join("")
          : '<p class="empty">Chưa có khoản chi.</p>'
      }</div>\n    <div class="card"><h2>Cân đối</h2><div class="lb">Đã chi / tổng mức đầu tư</div>${st(n.budget ? (n.chi / n.budget) * 100 : 0, n.over ? "var(--ac2)" : "var(--ok)", planAt(t, i()))}<div class="lb">Đã thu / tổng mức đầu tư</div>${st(n.budget ? (n.thu / n.budget) * 100 : 0, "var(--bl)")}<p class="hint">Vạch đỏ: tiến độ kế hoạch hôm nay, để so giải ngân với tiến độ. Khoản đã chi gồm phiếu chi và các đợt thanh toán hợp đồng ở trạng thái “Đã chi”.</p></div></div>\n    <div class="card" style="margin-top:12px"><h2>Sổ thu chi</h2>${o.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Ngày</th><th>Loại</th><th>Số phiếu</th><th>Khoản mục</th><th>Nội dung</th><th class="n">Thu</th><th class="n">Chi</th></tr></thead><tbody>${o.map((t) => `<tr class="cl" data-${t.ref}="${e(t.id)}"><td>${c(t.d)}</td><td>${at(t.k, "Thu" === t.k ? "t-blu" : "t-red")}</td><td>${e(t.no)}</td><td>${e(t.ct)}</td><td>${e(t.desc)}</td><td class="n">${"Thu" === t.k ? h(t.a) : ""}</td><td class="n">${"Chi" === t.k ? h(t.a) : ""}</td></tr>`).join("")}</tbody><tfoot><tr><td>Cộng</td><td></td><td></td><td></td><td></td><td class="n" data-l="Thu">${h(n.thu)}</td><td class="n" data-l="Chi">${h(n.chi)}</td></tr></tfoot></table></div>` : '<p class="empty">Chưa có phiếu thu chi.</p>'}</div>`
    );
  }
  function allLinks(t) {
    const n = [],
      e = (t, e, a) => (t || []).forEach((t, s) => n.push({ ...t, where: e, act: a, i: s }));
    return (
      e(t.links, "Dự án", "proj:" + t.id),
      K(t.id).forEach((t) => e(t.links, "Việc: " + t.title, "task:" + t.id)),
      A.contracts
        .filter((n) => n.projectId === t.id)
        .forEach((t) => e(t.links, "HĐ " + (t.no || t.name), "contract:" + t.id)),
      A.payments
        .filter((n) => n.projectId === t.id)
        .forEach((t) =>
          e(
            t.links,
            ("Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + t.no) +
              " – HĐ " +
              ((q(t.contractId) || {}).no || ""),
            "pay:" + t.id,
          ),
        ),
      A.cash
        .filter((n) => n.projectId === t.id)
        .forEach((t) => e(t.links, "Phiếu " + t.docNo, "cash:" + t.id)),
      n.sort((t, n) => (n.at || "").localeCompare(t.at || ""))
    );
  }
  const rt = (t) =>
      /drive\.google|docs\.google/.test(t)
        ? "Google Drive"
        : /onedrive|sharepoint|1drv/.test(t)
          ? "OneDrive"
          : (t.match(/^https?:\/\/([^/]+)/) || [])[1] || "",
    lt = (t) => (/^https?:\/\//i.test(t || "") ? t : "#");
  function linkView(t) {
    return (t || []).length
      ? `<div class="links" style="display:grid">${t.map((t) => `<div class="ln"><a href="${e(lt(t.url))}" target="_blank" rel="noopener">${e(t.name || t.url)}</a><span class="lb">${e(rt(t.url))}</span></div>`).join("")}</div>`
      : '<p class="empty">Chưa có tài liệu.</p>';
  }
  function cmtView(t) {
    return (t || []).length
      ? `<div class="cmts">${t
          .slice()
          .reverse()
          .map((t) => `<p><time>${e(t.at)} · ${e(t.by || "")}</time>${e(t.text)}</p>`)
          .join("")}</div>`
      : '<p class="empty">Chưa có trao đổi.</p>';
  }
  function vDocs(t) {
    const n = allLinks(t),
      a = b(W.q),
      s = n.filter((t) => !a || b(t.name + t.where).includes(a));
    return (
      ct(t, "Tài liệu", '<button class="pri" data-act="newDoc">+ Thêm tài liệu</button>') +
      `<div style="margin-bottom:10px"><input id="fq" type="search" placeholder="Tìm tài liệu…" value="${e(W.q)}"></div>\n    <div class="card">${s.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Tài liệu</th><th>Nơi lưu</th><th>Gắn với</th><th>Ngày thêm</th><th></th></tr></thead><tbody>${s.map((t) => `<tr><td><a href="${e(lt(t.url))}" target="_blank" rel="noopener"><b>${e(t.name || t.url)}</b></a></td><td>${e(rt(t.url))}</td><td><a href="#" data-open="${e(t.act)}">${e(t.where)}</a></td><td>${e((t.at || "").slice(0, 10).split("-").reverse().join("/"))}</td><td><button class="sm" data-act="editDoc" data-id="${e(t.act + "|" + t.i)}">Sửa / Xóa</button></td></tr>`).join("")}</tbody></table></div>` : '<p class="empty">Chưa có tài liệu. Thêm bằng nút “+ Thêm tài liệu”, hoặc trên điện thoại: mở tệp trong Drive → Chia sẻ → chọn app QLDA.</p>'}</div>`
    );
  }
  function vLog(t) {
    const n = A.logs
      .filter((n) => n.pid === t.id)
      .sort((t, n) => n.at.localeCompare(t.at))
      .slice(0, 400);
    return (
      ct(t, "Lịch sử hoạt động") +
      `<div class="card">${n.length ? `<table class="stack"><thead><tr><th>Thời gian</th><th>Người</th><th>Nội dung</th></tr></thead><tbody>${n.map((t) => `<tr><td style="white-space:nowrap">${e(t.at.slice(11))} ${e(t.at.slice(0, 10).split("-").reverse().join("/"))}</td><td>${e(t.by)}</td><td>${e(t.text)}</td></tr>`).join("")}</tbody></table>` : '<p class="empty">Chưa có hoạt động.</p>'}</div>`
    );
  }
  function vIO() {
    return '<div class="ph"><h1>Nhập và xuất Excel</h1></div>\n  <div class="grid"><div class="card"><h2>Nhập từ Excel</h2><p>Chọn file Excel theo mẫu (gồm các sheet <b>Dự án, Hợp đồng, Bảo lãnh, Thanh toán, Công việc, Thu chi</b>; không cần đủ cả 6). App sẽ cho xem trước những gì được thêm mới hoặc cập nhật rồi mới lưu.</p>\n   <p class="hint">App nhận ra dữ liệu đã có theo: mã dự án · số hợp đồng · số bảo lãnh · số hợp đồng + loại + đợt · mã dự án + mã công việc (hoặc hạng mục + tên việc; muốn đổi mã thì điền mã cũ vào cột <b>Mã cũ</b>) · mã dự án + số phiếu. Ô để trống trong file sẽ không xóa dữ liệu đang có.</p>\n   <button class="pri" data-act="import">Chọn file Excel…</button></div>\n  <div class="card"><h2>Xuất ra Excel</h2><p>Xuất toàn bộ dữ liệu theo đúng mẫu trên, để lưu trữ, gửi đi hoặc sửa hàng loạt rồi nhập lại.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="pri" data-act="export">Xuất toàn bộ dữ liệu</button><button data-act="exportBlank">Tải file mẫu trống</button></div></div></div>';
  }
  let dt = null;
  function vAcc() {
    const t = "cloud" === N.mode ? N.localCount() : 0;
    return `<div class="ph"><h1>Tài khoản và cài đặt</h1></div><div class="grid">\n  <div class="card"><h2>Tài khoản</h2>${"cloud" === N.mode ? `<p>Đang đăng nhập: <b>${e(N.user.email || N.user.displayName)}</b><br><span class="mu">Dữ liệu đồng bộ trên mọi máy đăng nhập cùng tài khoản này.</span></p>` : `<p><b>Chưa đăng nhập.</b> Dữ liệu chỉ lưu trên thiết bị này.${N.hasCloud() ? "" : " App chưa được cài phần đồng bộ (xem hướng dẫn mục 2)."}</p>`}\n   ${t ? `<p class="w">Thiết bị này còn ${t} mục dữ liệu nhập lúc chưa đăng nhập.</p><button data-act="upload">Đưa dữ liệu đó lên tài khoản</button> ` : ""}<button data-act="logout">${"cloud" === N.mode ? "Đăng xuất" : "Đăng nhập"}</button></div>\n  <div class="card"><h2>Nhập bằng giọng nói (AI Gemini)</h2><p class="mu" style="margin-top:0">Không bắt buộc. Có mã thì nút 🎤 hiểu câu nói dài, vòng vo tốt hơn. Lấy mã miễn phí tại <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → Create API key, rồi dán vào đây. Mã lưu trong tài khoản, dùng chung điện thoại và máy tính.</p>\n  <div style="display:flex;gap:6px;flex-wrap:wrap"><input id="gemKey" type="password" autocomplete="off" placeholder="Dán mã API vào đây" value="${e(bt("geminiKey"))}" style="flex:1;min-width:180px"><button class="pri" data-act="saveGemini">Lưu</button></div>${bt("geminiKey") ? '<p class="g" style="margin-bottom:0">Đã có mã – nút 🎤 đang dùng Gemini.</p>' : ""}</div>\n  <div class="card"><h2>Cài app vào máy</h2>${dt ? '<button class="pri" data-act="install">Cài đặt QLDA</button>' : matchMedia("(display-mode: standalone)").matches ? '<p class="g">App đang chạy ở chế độ đã cài.</p>' : "<p>Trên Chrome/Edge: bấm biểu tượng cài đặt ở thanh địa chỉ, hoặc menu ⋮ → <b>Cài đặt ứng dụng</b> / <b>Thêm vào màn hình chính</b>.</p>"}</div>\n  <div class="card"><h2>Google Drive</h2><p>${y.googleApiKey ? '<span class="g">Đã bật khung chọn tệp Google Drive.</span>' : "Chưa bật khung chọn tệp Google Drive (hướng dẫn mục 3). Vẫn dán link được."}</p></div></div>`;
  }
  addEventListener("beforeinstallprompt", (t) => {
    (t.preventDefault(), (dt = t), "acc" === Y.v && render());
  });
  const ht = (t) => (A.appts || []).filter((n) => !t || n.projectId === t),
    pt = (t, n = 7) =>
      ht(t)
        .filter((t) => !t.done && t.date && t.date >= i() && t.date <= d(i(), n))
        .sort((t, n) => (t.date + (t.time || "")).localeCompare(n.date + (n.time || ""))),
    ut = (t) => ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][o(t).getDay()],
    gt = (t) => {
      if (!t) return "?";
      const n = l(i(), t);
      return 0 === n ? "Hôm nay" : 1 === n ? "Ngày mai" : 2 === n ? "Ngày kia" : ut(t) + " " + r(t);
    };
  function apptList(t, n) {
    return t.length
      ? `<ul class="alert">${t.map((t) => `<li data-appt="${e(t.id)}" style="display:flex;gap:10px;align-items:baseline"><b style="min-width:100px;white-space:nowrap" class="${l(i(), t.date) <= 1 ? "r" : ""}">${gt(t.date)}${t.time ? " " + e(t.time) : ""}</b><span>${e(t.title)}${t.location ? `<span class="lb"> · ${e(t.location)}</span>` : ""}${n && t.projectId ? `<span class="lb"> · ${e(V(t.projectId))}</span>` : ""}</span></li>`).join("")}</ul>`
      : '<p class="empty">Không có lịch hẹn trong 7 ngày tới.</p>';
  }
  const mt = (t) =>
      `<div class="card"><h2>Lịch hẹn sắp tới<span class="sp"></span><button class="sm pri" data-act="pasteAppt">Dán lịch hẹn</button><button class="sm" data-act="newAppt">+ Lịch hẹn</button></h2>${apptList(pt(t), !t)}</div>`,
    vt = [
      "chứng kiến",
      "tham dự",
      "tham gia",
      "kiểm tra",
      "nghiệm thu",
      "họp",
      "làm việc",
      "thí nghiệm",
      "kiểm định",
      "bàn giao",
      "khảo sát",
      "giao ban",
      "đối chiếu",
      "thẩm định",
      "đo đạc",
      "lấy mẫu",
    ],
    ft =
      /\b(cong ty|cty|co phan|cp|tnhh|mtv|xay dung|tu van|dau tu|thuong mai|dich vu|tong hop|nha thau|chu dau tu|ban qlda|ky thuat|va)\b/g,
    $t = (t) =>
      String(t || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .replace(ft, " ")
        .replace(/[^a-z0-9]/g, "");
  function parseInvite(t, n) {
    const e = String(t || "")
      .replace(/\r/g, "")
      .trim();
    if (!e) return null;
    const s = e.toLowerCase();
    let o,
      c = "",
      r = "";
    if ((o = s.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})/))) {
      let t = +o[3];
      (t < 100 && (t += 2e3), (c = t + "-" + a(o[2]) + "-" + a(o[1])));
    } else if (
      (o = s.match(/ngày\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/)) ||
      (o = s.match(/(?:^|\s)(\d{1,2})\/(\d{1,2})(?!\/)/))
    ) {
      const t = new Date().getFullYear();
      ((c = t + "-" + a(o[2]) + "-" + a(o[1])), c < i() && (c = t + 1 + c.slice(4)));
    } else
      /ngày kia/.test(s)
        ? (c = d(i(), 2))
        : /(ngày mai|sáng mai|trưa mai|chiều mai|tối mai)/.test(s)
          ? (c = d(i(), 1))
          : /(hôm nay|sáng nay|trưa nay|chiều nay|tối nay)/.test(s) && (c = i());
    if (
      (c && !/^\d{4}-\d{2}-\d{2}$/.test(c) && (c = ""),
      (o = s.match(/(\d{1,2})\s*(?:h|giờ|g|:)\s*(\d{1,2})?(?!\d)/)))
    ) {
      let t = +o[1];
      const n = +(o[2] || 0),
        e = s.slice(Math.max(0, o.index - 12), o.index + o[0].length + 12);
      (/chiều|tối|pm/.test(e) && t < 12 && (t += 12), t < 24 && n < 60 && (r = a(t) + ":" + a(n)));
    }
    let l = "";
    const h =
      e.match(/(?:địa điểm|địa chỉ)\s*[:：]?\s*([\s\S]+?)(?=\n\s*[-•*+]|\n\s*\n|trân trọng|$)/i) ||
      e.match(/\btại\s+([\s\S]+?)(?=\n\s*[-•*+]|\n\s*\n|[.;]\s|trân trọng|$)/i);
    h &&
      (l = h[1]
        .replace(/\s*\n\s*/g, " ")
        .trim()
        .replace(/[.;,:]+$/, ""));
    const p = e
      .split(/\n\s*[-•*+]?\s*(?:thời gian|địa điểm|địa chỉ|thành phần|nội dung)\s*[:：]/i)[0]
      .replace(/\s*\n\s*/g, " ")
      .trim();
    let u = "",
      m = p;
    (o = p.match(/^(.*?)\s*(?:trân trọng\s+)?(?:kính mời|xin mời|trân trọng mời|mời)\s+(.*)$/i)) &&
      ((u = o[1].replace(/[,:]+$/, "").trim()), (m = o[2]));
    const v = m.toLowerCase(),
      f = vt
        .map((t) => v.indexOf(t))
        .filter((t) => t >= 0)
        .sort((t, n) => t - n)[0];
    (null != f && (m = m.slice(f)),
      (m = m
        .replace(/\s*[-–]?\s*(?:vào\s+)?(?:lúc\s+)?\d{1,2}\s*(?:h|giờ)[\s\S]*$/i, "")
        .replace(/[.:,;\s]+$/, "")
        .trim()),
      (m = m.charAt(0).toUpperCase() + m.slice(1)),
      m.length > 160 && (m = m.slice(0, 157) + "…"));
    let $ = n || "";
    if (!$) {
      const t = $t(e);
      for (const n of A.projects.filter((t) => "Đóng" !== t.status))
        if (
          (n.members || []).some((n) => {
            const e = $t(n.name);
            return e.length >= 4 && t.includes(e);
          })
        ) {
          $ = n.id;
          break;
        }
      $ ||
        1 !== A.projects.filter((t) => "Đóng" !== t.status).length ||
        ($ = A.projects.find((t) => "Đóng" !== t.status).id);
    }
    return {
      id: g(),
      title: m || "Lịch hẹn",
      date: c,
      time: r,
      location: l,
      inviter: u,
      raw: e,
      projectId: $,
      done: !1,
    };
  }
  function splitInvites(t, n) {
    const e = String(t || "")
        .split(/trân trọng\s*[!.]*\s*(?:\n|$)|\n\s*\n/i)
        .map((t) => t.trim())
        .filter((t) => t.length > 8),
      a = [];
    e.forEach((t) => {
      /\d{1,2}\s*[\/\-.]\s*\d{1,2}|ngày mai|hôm nay|ngày kia|sáng nay|chiều nay|sáng mai|chiều mai/i.test(
        t,
      ) || !a.length
        ? a.push(t)
        : (a[a.length - 1] += "\n" + t);
    });
    const s = a.map((t) => parseInvite(t, n)).filter((t) => t && t.date);
    return s.length ? s : [parseInvite(t, n)].filter(Boolean);
  }
  function gcalUrl(t) {
    const n = (t.date || i()).replace(/-/g, "");
    let e;
    if (t.time) {
      const [s, i] = t.time.split(":").map(Number),
        o = Math.min(23, s + 1),
        c = s + 1 > 23 ? 59 : i;
      e = n + "T" + a(s) + a(i) + "00/" + n + "T" + a(o) + a(c) + "00";
    } else e = n + "/" + d(t.date || i(), 1).replace(/-/g, "");
    const s = [
      t.inviter ? "Bên mời: " + t.inviter : "",
      t.projectId ? "Dự án: " + V(t.projectId) : "",
      t.note || "",
    ]
      .filter(Boolean)
      .join("\n");
    return (
      "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" +
      encodeURIComponent(t.title || "Lịch hẹn") +
      "&dates=" +
      e +
      "&ctz=Asia/Ho_Chi_Minh&location=" +
      encodeURIComponent(t.location || "") +
      "&details=" +
      encodeURIComponent(s)
    );
  }
  function downloadIcs(t) {
    const n = (t.date || i()).replace(/-/g, ""),
      e = (t) =>
        String(t || "")
          .replace(/[\\,;]/g, (t) => "\\" + t)
          .replace(/\n/g, "\\n"),
      a = (n) => [
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        "DESCRIPTION:" + e(t.title),
        "TRIGGER:" + n,
        "END:VALARM",
      ],
      s = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//QLDA//VI",
        "BEGIN:VEVENT",
        "UID:" + t.id + "@qlda",
        "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
        t.time ? "DTSTART:" + n + "T" + t.time.replace(":", "") + "00" : "DTSTART;VALUE=DATE:" + n,
        t.time ? "DURATION:PT1H" : "DTEND;VALUE=DATE:" + d(t.date || i(), 1).replace(/-/g, ""),
        "SUMMARY:" + e(t.title),
        "LOCATION:" + e(t.location),
        "DESCRIPTION:" + e((t.inviter ? "Bên mời: " + t.inviter + "\n" : "") + (t.note || "")),
        ...a("-P1D"),
        ...a("-PT1H"),
        "END:VEVENT",
        "END:VCALENDAR",
      ],
      o = document.createElement("a");
    ((o.href = URL.createObjectURL(new Blob([s.join("\r\n")], { type: "text/calendar" }))),
      (o.download = "lich-hen-" + (t.date || "moi") + ".ics"),
      document.body.appendChild(o),
      o.click(),
      o.remove());
  }
  function formAppt(t) {
    const n = !(A.appts || []).some((n) => n.id === t.id);
    ((xt = { k: "appts", it: t, links: [...(t.links || [])], comments: [...(t.comments || [])] }),
      openDlg(
        `<h2>${n ? "Thêm lịch hẹn" : "Lịch hẹn"}</h2>\n  ${fld("title", "Nội dung", t.title, { req: 1, wide: 1 })}\n  ${fld("projectId", "Dự án", t.projectId || "", { t: "select", opts: [["", "— Không gắn dự án —"], ...A.projects.map((t) => [t.id, t.name])] })}${fld("inviter", "Bên mời / chủ trì", t.inviter)}\n  ${fld("date", "Ngày", t.date, { t: "date" })}${fld("time", "Giờ", t.time, { t: "time" })}\n  ${fld("location", "Địa điểm", t.location, { wide: 1 })}\n  ${fld("note", "Ghi chú, việc cần chuẩn bị", t.note, { t: "textarea", wide: 1, rows: 2 })}\n  <label class="chk full"><input type="checkbox" name="done" ${t.done ? "checked" : ""}> Đã xong</label>\n  <h3>Nhắc lịch trên điện thoại</h3>\n  <div class="full" style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="pri sm" data-act="apptGcal">Thêm vào Google Calendar</button><button type="button" class="sm" data-act="apptIcs">Tải file lịch .ics</button><button type="button" class="sm" data-act="apptMap">Chỉ đường</button></div>\n  <p class="full hint" style="margin:0">Google Calendar nhắc theo thông báo mặc định của tài khoản (thường trước 30 phút), có thể thêm “trước 1 ngày” ngay trên màn hình tạo sự kiện. File .ics đã cài sẵn nhắc trước 1 ngày và trước 1 giờ.</p>\n  ${t.raw ? `<details class="full"><summary class="lb" style="cursor:pointer">Tin nhắn gốc</summary><p style="white-space:pre-wrap;font-size:13px;margin:6px 0">${e(t.raw)}</p></details>` : ""}\n  ${linksEd()}${cmtEd()}${jt(!n)}`,
        !0,
      ));
  }
  function openPasteDlg(t) {
    ((xt = { k: "paste", it: {} }),
      openDlg(
        `<h2>Dán lịch hẹn</h2><p class="full hint" style="margin:0">Trong Zalo: giữ vào tin nhắn → <b>Sao chép</b>, rồi dán vào ô dưới (giữ ngón tay → Dán). Dán nhiều tin một lúc cũng được.</p>\n  <label class="fld wide"><span>Tin nhắn</span><textarea id="pasteTxt" rows="9">${e(t || "")}</textarea></label>\n  <div class="acts2"><span class="sp"></span><button type="button" data-act="close">Đóng</button><button type="button" class="pri" data-act="parseAppt">Tách lịch hẹn</button></div>`,
      ));
  }
  function handleParsed(t) {
    return t.length
      ? 1 === t.length
        ? (t[0].date || toast("Chưa nhận ra ngày – hãy chọn ngày giờ", 4e3), formAppt(t[0]))
        : ((xt = { k: "choose", it: {}, list: t }),
          void openDlg(
            `<h2>Tìm thấy ${t.length} lịch hẹn</h2><div class="deps" style="max-height:55vh">${t.map((t, n) => `<label class="chk" style="align-items:flex-start"><input type="checkbox" name="_pick" value="${n}" checked> <span><b>${gt(t.date)} ${e(t.time)}</b> · ${e(t.title)}${t.location ? `<span class="lb"> · ${e(t.location)}</span>` : ""}</span></label>`).join("")}</div>\n  <p class="full hint" style="margin:0">Lưu xong, mở từng lịch để thêm vào Google Calendar.</p>\n  <div class="acts2"><span class="sp"></span><button type="button" data-act="close">Đóng</button><button type="button" class="pri" data-act="saveAppts">Lưu các lịch đã chọn</button></div>`,
          ))
      : toast("Chưa có nội dung để tách");
  }
  const bt = (t) => ((A.settings || []).find((n) => n.id === t) || {}).value || "",
    yt = [
      "thí nghiệm",
      "nghiệm thu",
      "kiểm tra",
      "kiểm định",
      "đổ bê tông",
      "lắp dựng",
      "lắp đặt",
      "ép cọc",
      "khoan cọc",
      "thi công",
      "đào",
      "lấy mẫu",
      "họp",
      "giao ban",
      "bàn giao",
      "trình",
      "nộp",
      "gửi",
      "phê duyệt",
      "thẩm định",
      "thẩm tra",
      "khảo sát",
      "đo đạc",
      "làm việc",
      "chứng kiến",
      "thanh toán",
      "tạm ứng",
      "quyết toán",
      "ký",
      "soạn",
      "lập",
      "xử lý",
      "sửa",
    ],
    kt = [
      [
        /thí nghiệm|cọc|móng|bê tông|cốt thép|ván khuôn|lắp dựng|thi công|đào|xây|trát|sơn|mep|lắp đặt|thanh toán|tạm ứng|khởi công/,
        /thi công/,
      ],
      [/nghiệm thu hoàn thành|bàn giao|hoàn công|pccc/, /nghiệm thu, bàn giao/],
      [/thầu|hsmt|hsdt|hợp đồng|bảo lãnh|bảo hiểm/, /lựa chọn nhà thầu/],
      [/thiết kế|thẩm tra|bản vẽ|dự toán/, /thiết kế/],
      [/giấy phép|mặt bằng|đấu nối|thỏa thuận/, /thủ tục/],
      [/quyết toán|kiểm toán|bảo hành/, /quyết toán/],
      [/khảo sát|chủ trương|khả thi|bckt/, /chuẩn bị/],
    ],
    Tt = [
      [/nhà thầu|xây lắp/, /nhà thầu|thi công/],
      [/giám sát|tvgs/, /giám sát|tvgs/],
      [/thiết kế|tvtk/, /thiết kế/],
      [/thẩm tra/, /thẩm tra/],
      [/khảo sát/, /khảo sát/],
      [/kiểm toán/, /kiểm toán/],
      [/đấu thầu/, /đấu thầu/],
      [/ban qlda|ban quản lý|chủ đầu tư|cđt/, /ban qlda|chủ đầu tư/],
    ];
  function whenOf(t) {
    let n,
      e = "",
      s = "";
    const c = ["chủ nhật", "thứ 2", "thứ 3", "thứ 4", "thứ 5", "thứ 6", "thứ 7"],
      r = { "thứ hai": 1, "thứ ba": 2, "thứ tư": 3, "thứ năm": 4, "thứ sáu": 5, "thứ bảy": 6 };
    if ((n = t.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*(\d{2,4}))?/))) {
      let t = n[3] ? +n[3] : new Date().getFullYear();
      (t < 100 && (t += 2e3),
        (e = t + "-" + a(n[2]) + "-" + a(n[1])),
        !n[3] && e < i() && (e = t + 1 + e.slice(4)));
    } else if ((n = t.match(/ngày\s+(\d{1,2})(?!\s*(?:ngày|giờ|h\b))/))) {
      const t = new Date();
      let s = t.getFullYear() + "-" + a(t.getMonth() + 1) + "-" + a(n[1]);
      if (s < i()) {
        const e = new Date(t.getFullYear(), t.getMonth() + 1, 1);
        s = e.getFullYear() + "-" + a(e.getMonth() + 1) + "-" + a(n[1]);
      }
      e = s;
    } else if (/ngày kia/.test(t)) e = d(i(), 2);
    else if (/(ngày mai|sáng mai|trưa mai|chiều mai|tối mai)/.test(t)) e = d(i(), 1);
    else if (/(hôm nay|sáng nay|chiều nay|tối nay)/.test(t)) e = i();
    else {
      let n = -1;
      if (
        (c.forEach((e, a) => {
          t.includes(e) && (n = a);
        }),
        Object.entries(r).forEach(([e, a]) => {
          t.includes(e) && (n = a);
        }),
        n >= 0)
      ) {
        let a = (n - o(i()).getDay() + 7) % 7 || 7;
        (/tuần sau|tuần tới/.test(t) && a < 7 && (a += 7), (e = d(i(), a)));
      }
    }
    if ((e && !/^\d{4}-\d{2}-\d{2}$/.test(e) && (e = ""), (n = t.match(/trong\s+(\d+)\s+ngày/))))
      s = d(e || i(), +n[1]);
    else if (/trong tuần/.test(t)) {
      const t = o(i()).getDay();
      s = d(i(), 0 === t ? 0 : 7 - t);
    } else /trước/.test(t) && e && ((s = e), (e = ""));
    let l = "";
    if ((n = t.match(/(\d{1,2})\s*(?:h|giờ)\s*(\d{1,2})?(?!\d)/)) || (n = t.match(/(\d{1,2}):(\d{2})/))) {
      let e = +n[1];
      const s = +(n[2] || 0),
        i = t.slice(Math.max(0, n.index - 12), n.index + n[0].length + 12);
      (/chiều|tối/.test(i) && e < 12 && (e += 12), e < 24 && s < 60 && (l = a(e) + ":" + a(s)));
    }
    return { date: e, due: s, time: l };
  }
  function parseVoice(t, n) {
    const e = String(t || "").trim(),
      a = e.toLowerCase(),
      s = $t(e),
      i = A.projects.filter((t) => "Đóng" !== t.status);
    let o = n || "";
    const c = (t) =>
        String(t || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/gi, "d")
          .toLowerCase()
          .split(/[^a-z0-9]+/)
          .filter(Boolean),
      r = ["du", "an", "cong", "trinh", "goi", "thau"];
    if (!o) {
      const t =
        (() => {
          const t = a.match(/dự án\s+(.+)/);
          if (t) {
            const n = c(t[1]).slice(0, 2).join(" "),
              e =
                i.find((t) => (" " + c(t.name).join(" ") + " ").includes(" " + n + " ")) ||
                i.find((t) => (" " + c(t.name).join(" ") + " ").includes(" " + n.split(" ")[0] + " "));
            if (e) return e;
          }
          const n = " " + c(e).join(" ") + " ";
          let s = null,
            o = 1;
          return (
            i.forEach((t) => {
              const e = c(t.name).filter(
                (t) => t.length > 1 && !r.includes(t) && n.includes(" " + t + " "),
              ).length;
              e > o && ((o = e), (s = t));
            }),
            s
          );
        })() ||
        i.find((t) => t.code && a.includes(String(t.code).toLowerCase() + " ")) ||
        i.find((t) =>
          (t.members || []).some((t) => {
            const n = $t(t.name);
            return n.length >= 4 && s.includes(n);
          }),
        ) ||
        (1 === i.length ? i[0] : null);
      o = t ? t.id : "";
    }
    const l = A.projects.find((t) => t.id === o),
      d = (l && l.members) || [];
    let h =
      (
        d.find((t) => {
          const n = $t(t.name);
          return n.length >= 4 && s.includes(n);
        }) || {}
      ).name || "";
    if (!h)
      for (const [t, n] of Tt)
        if (t.test(a)) {
          const t = d.find(
            (t) => n.test((t.role || "").toLowerCase()) || n.test((t.name || "").toLowerCase()),
          );
          h = t ? t.name : "";
          break;
        }
    const { date: p, due: u, time: g } = whenOf(a),
      m = /(đã xong|xong rồi|đã hoàn thành|hoàn thành rồi|đã làm xong)/.test(a)
        ? "Hoàn thành"
        : /(đang|hôm nay|tiến hành|tổ chức)/.test(a)
          ? "Đang làm"
          : "Chưa làm";
    let v,
      f = e;
    (v = e.match(/(?:thêm|tạo|ghi)\s+(?:công\s+)?việc\s*[:,]?\s*(.+)$/i)) && (f = v[1]);
    const $ = f.toLowerCase(),
      b = yt
        .map((t) => $.search(new RegExp("(^|\\s)" + t + "(\\s|$|,)")))
        .filter((t) => t >= 0)
        .sort((t, n) => t - n)[0];
    (null != b && (f = f.slice(b).trim()),
      (f = f
        .replace(/\s+(?:ở|tại|của|cho|thuộc)\s+dự án(?:\s|$).*$/i, "")
        .replace(
          /[,.]?\s*(?:vào\s+)?(?:lúc\s+)?(?:\d{1,2}\s*(?:h|giờ)(?:\s|\d|$).*|(?:sáng|chiều|tối)\s+(?:nay|mai).*|hôm nay.*|ngày mai.*|ngày kia.*|(?:trước|vào|trong)?\s*ngày\s+\d.*|trước\s+(?:thứ|chủ nhật|\d).*|trong\s+\d+\s+ngày.*|trong tuần.*|thứ\s+\S+.*|chủ nhật.*|tuần (?:sau|tới).*)$/i,
          "",
        )
        .replace(/^[,.\s-]+|[,.;:\s]+$/g, "")),
      f.length > 150 && (f = f.slice(0, 147) + "…"),
      (f = f.charAt(0).toUpperCase() + f.slice(1)));
    const y = [
      ...new Set([
        ...K(o)
          .map((t) => t.phase)
          .filter(Boolean),
        ...PROJECT_TEMPLATE.map((t) => t[0]),
      ]),
    ];
    let k = "";
    for (const [t, n] of kt)
      if (t.test(a)) {
        k = y.find((t) => n.test(t.toLowerCase())) || "";
        break;
      }
    const T = g && !/(đã xong|đã hoàn thành)/.test(a) ? "appt" : "task",
      w = f.match(/\s(?:tại|ở)\s+(?!dự án)([^,.]+)$/i),
      x = w ? w[1].trim() : "";
    return (
      "appt" === T && w && (f = f.slice(0, w.index).trim()),
      {
        type: T,
        title: f || e,
        projectId: o,
        assignee: h,
        phase: k,
        date: p,
        due: u,
        time: g,
        status: m,
        location: x,
        notes: "",
      }
    );
  }
  async function geminiParse(t, n, e) {
    const a = bt("geminiKey");
    if (!a) return null;
    const s = A.projects
        .filter((t) => "Đóng" !== t.status)
        .map((t) => ({
          id: t.id,
          ten: t.name,
          ma: t.code,
          thanh_vien: (t.members || []).map((t) => t.name + (t.role ? " (" + t.role + ")" : "")),
          hang_muc: [
            ...new Set(
              K(t.id)
                .map((t) => t.phase)
                .filter(Boolean),
            ),
          ],
        })),
      o = `Bạn là trợ lý Ban QLDA xây dựng. Hôm nay là ${i()} (${ut(i())}). Phân tích câu nói sau của cán bộ Ban QLDA thành 1 công việc hoặc 1 lịch hẹn.\nCâu nói: «${t}»\nDự án đang mở: ${JSON.stringify(s)}\n${n ? "Người dùng đang ở trong dự án id=" + n + ", ưu tiên dự án này." : "Chọn dự án theo tên dự án hoặc tên thành viên được nhắc tới; không rõ thì để trống."}\nTrả về đúng 1 đối tượng JSON với các khóa:\ntype: "task" (công việc) hoặc "appt" (lịch hẹn có giờ cụ thể, cuộc họp, mời chứng kiến);\ntitle: tên công việc ngắn gọn, viết hoa chữ đầu, bỏ chủ ngữ, ngày giờ, tên dự án (ví dụ "Thí nghiệm nén tĩnh cọc");\nprojectId: id dự án hoặc "";\nassignee: tên thành viên phụ trách, lấy đúng tên trong danh sách thành viên (nói "nhà thầu" thì chọn thành viên có vai trò nhà thầu), hoặc "";\nphase: tên hạng mục lấy đúng trong danh sách hang_muc, hoặc "";\ndate: ngày bắt đầu/ngày hẹn YYYY-MM-DD hoặc ""; due: hạn hoàn thành YYYY-MM-DD hoặc ""; time: giờ HH:MM hoặc "";\nstatus: một trong ${JSON.stringify(k)}; location: địa điểm hoặc ""; notes: ý phụ cần ghi chú thêm hoặc "".`,
      c = new AbortController(),
      r = setTimeout(() => c.abort(), 15e3);
    try {
      for (const t of ["gemini-flash-latest", "gemini-2.5-flash"]) {
        const n = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${t}:generateContent`,
          {
            method: "POST",
            signal: c.signal,
            headers: { "Content-Type": "application/json", "x-goog-api-key": a },
            body: JSON.stringify({
              contents: [{ parts: [{ text: o }] }],
              generationConfig: { responseMimeType: "application/json", temperature: 0.1 },
            }),
          },
        );
        if (404 === n.status) continue;
        const s = await n.json();
        if (!n.ok) throw new Error((s.error && s.error.message) || n.status);
        let i = JSON.parse(((((s.candidates || [])[0] || {}).content || {}).parts || [{}])[0].text || "{}");
        Array.isArray(i) && (i = i[0] || {});
        const r = (t) => /^\d{4}-\d{2}-\d{2}$/.test(t || ""),
          l = { ...e };
        return (
          ("task" !== i.type && "appt" !== i.type) || (l.type = i.type),
          ["title", "assignee", "phase", "location", "notes"].forEach((t) => {
            "string" == typeof i[t] && i[t].trim() && (l[t] = i[t].trim());
          }),
          i.projectId && A.projects.some((t) => t.id === i.projectId) && (l.projectId = i.projectId),
          ["date", "due"].forEach((t) => {
            r(i[t]) && (l[t] = i[t]);
          }),
          /^\d{2}:\d{2}$/.test(i.time || "") && (l.time = i.time),
          k.includes(i.status) && (l.status = i.status),
          (l.ai = 1),
          l
        );
      }
      throw new Error("không tìm thấy model");
    } catch (t) {
      return (
        toast(
          "Gemini lỗi (" +
            ("AbortError" === t.name ? "quá lâu" : t.message) +
            ") – dùng cách phân tích thường",
          4500,
        ),
        null
      );
    } finally {
      clearTimeout(r);
    }
  }
  let wt = null;
  function openVoiceDlg() {
    xt = { k: "voice", it: {} };
    openDlg(
      `<h2>Nói công việc</h2>\n  <p class="full hint" style="margin:0">Ví dụ: “hôm nay nhà thầu tổ chức thí nghiệm nén tĩnh cọc”, “thêm việc TVGS gửi báo cáo tuần trước thứ 6”, “8 giờ sáng mai họp giao ban ở công trường”.</p>\n  <div class="full" style="display:flex;gap:8px;align-items:center">${window.SpeechRecognition || window.webkitSpeechRecognition ? '<button type="button" class="pri" data-act="micGo" id="micBtn">🎤 Bấm để nói</button>' : '<span class="hint">Trình duyệt này chưa hỗ trợ nhận giọng nói – bấm vào ô dưới rồi dùng nút 🎤 trên bàn phím điện thoại.</span>'}<span id="micSt" class="lb"></span></div>\n  <label class="fld wide"><span>Nội dung (sửa được)</span><textarea id="vTxt" rows="4"></textarea></label>\n  <p class="full hint" style="margin:0">${bt("geminiKey") ? "Đang dùng Gemini để phân tích." : "Phân tích theo từ khóa. Nhập mã Gemini ở mục Tài khoản để app hiểu câu dài tốt hơn."}</p>\n  <div class="acts2"><span class="sp"></span><button type="button" data-act="close">Đóng</button><button type="button" class="pri" data-act="voiceGo">Tạo phiếu</button></div>`,
    );
  }
  function micToggle() {
    const n = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!n) return;
    if (wt) return void wt.stop();
    const e = t("#vTxt"),
      a = e.value ? e.value.trim() + " " : "";
    let s = new n();
    ((wt = s), (s.lang = "vi-VN"), (s.interimResults = !0), (s.continuous = !0));
    let i = "";
    ((s.onresult = (n) => {
      let e = "";
      for (let t = 0; t < n.results.length; t++) e += n.results[t][0].transcript;
      (t("#vTxt") && (t("#vTxt").value = a + e), (i = "Xong – bấm “Tạo phiếu”"));
    }),
      (s.onerror = (t) => {
        i =
          "not-allowed" === t.error
            ? "Chưa cho phép dùng micro"
            : "no-speech" === t.error
              ? "Không nghe thấy gì"
              : "Lỗi: " + t.error;
      }),
      (s.onend = () => {
        ((wt = null),
          t("#micBtn") && (t("#micBtn").textContent = "🎤 Bấm để nói"),
          t("#micSt") && (t("#micSt").textContent = i));
      }),
      s.start(),
      (t("#micBtn").textContent = "⏹ Dừng"),
      (t("#micSt").textContent = "Đang nghe…"));
  }
  async function voiceGo() {
    wt && wt.stop();
    const n = (t("#vTxt").value || "").trim();
    if (!n) return toast("Chưa có nội dung");
    const e = "p" === Y.v ? Y.pid : "",
      a = t("[data-act=voiceGo]");
    a && ((a.disabled = !0), (a.textContent = "Đang phân tích…"));
    const s = parseVoice(n, e),
      o = (await geminiParse(n, e, s)) || s;
    if ("appt" === o.type)
      return formAppt({
        id: g(),
        projectId: o.projectId,
        title: o.title,
        date: o.date || o.due || i(),
        time: o.time,
        location: o.location,
        inviter: "",
        note: o.notes,
        raw: n,
        done: !1,
      });
    const c = o.status || "Chưa làm",
      r = o.date || i();
    (formTask({
      id: g(),
      projectId: o.projectId || (A.projects[0] || {}).id,
      title: o.title,
      phase: o.phase,
      assignee: o.assignee,
      start: r,
      due: o.due || r,
      status: c,
      progress: "Hoàn thành" === c ? 100 : 0,
      doneDate: "Hoàn thành" === c ? r : "",
      notes: [o.notes, "Ghi bằng giọng nói: “" + n + "”"].filter(Boolean).join("\n"),
      deps: [],
    }),
      o.projectId || toast("Chưa nhận ra dự án – hãy chọn dự án", 4e3));
  }
  if (!t("#fabMic")) {
    const Bt = document.createElement("button");
    ((Bt.id = "fabMic"),
      (Bt.type = "button"),
      (Bt.title = "Nói công việc"),
      (Bt.textContent = "🎤"),
      (Bt.dataset.act = "voice"),
      document.body.appendChild(Bt));
  }
  let xt = null,
    Ct = !1;
  function fld(t, n, a, s = {}) {
    const i = s.t || "text",
      o = s.req ? " <b>*</b>" : "",
      c = "fld" + (s.wide ? " wide" : "");
    let r;
    return (
      (r =
        "select" === i
          ? `<select name="${t}" id="f_${t}">${s.opts
              .map((t) => {
                const [n, s] = Array.isArray(t) ? t : [t, t];
                return `<option value="${e(n)}" ${String(n) === String(a ?? "") ? "selected" : ""}>${e(s)}</option>`;
              })
              .join("")}</select>`
          : "textarea" === i
            ? `<textarea name="${t}" id="f_${t}" rows="${s.rows || 3}" placeholder="${e(s.ph || "")}">${e(a)}</textarea>`
            : "money" === i
              ? `<input name="${t}" id="f_${t}" data-money inputmode="numeric" value="${a || 0 === a ? h(a) : ""}">`
              : "num" === i
                ? `<input name="${t}" id="f_${t}" data-num inputmode="decimal" value="${e(a ?? "")}">`
                : `<input name="${t}" id="f_${t}" type="${i}" value="${e(a ?? "")}" ${s.list ? `list="${s.list}"` : ""} ${s.req ? "required" : ""} placeholder="${e(s.ph || "")}">`),
      `<label class="${c}"><span>${n}${o}</span>${r}${s.help ? `<span class="hint">${s.help}</span>` : ""}</label>`
    );
  }
  const Dt = (t, n) =>
    `<datalist id="${t}">${[...new Set(n.filter(Boolean))].map((t) => `<option value="${e(t)}">`).join("")}</datalist>`;
  function rowsEd(t, n, a) {
    const s = n.map((t) => t[2] || "1fr").join(" "),
      i = (t = {}) =>
        `<div class="rw" style="--cols:${s}">${n.map(([n, a, , s, i]) => ("list" === s ? `<input data-f="${n}" aria-label="${a}" placeholder="${a}" list="${i}" value="${e(t[n] ?? "")}">` : "select" === s ? `<select data-f="${n}" aria-label="${a}">${i.map((a) => `<option ${a === t[n] ? "selected" : ""}>${e(a)}</option>`).join("")}</select>` : `<input data-f="${n}" aria-label="${a}" placeholder="${a}" ${"date" === s ? 'type="date"' : ""} ${"money" === s ? 'data-money inputmode="numeric"' : ""} value="${"money" === s ? (t[n] ? h(t[n]) : "") : e(t[n] ?? "")}">`)).join("")}<button type="button" class="sm ghost" data-act="rowDel" aria-label="Xóa dòng">✕</button></div>`;
    return `<div class="rows" data-rows="${t}"><div class="rw h" style="--cols:${s}">${n.map((t) => `<span>${t[1]}</span>`).join("")}<span></span></div>${(a || []).map(i).join("")}<template>${i()}</template><button type="button" class="sm" data-act="rowAdd" style="justify-self:start">+ Thêm dòng</button></div>`;
  }
  function readRows(t) {
    return n(`[data-rows="${t}"] > .rw:not(.h)`)
      .map((t) => {
        const n = {};
        return (
          t
            .querySelectorAll("[data-f]")
            .forEach((t) => (n[t.dataset.f] = t.hasAttribute("data-money") ? p(t.value) : t.value.trim())),
          n
        );
      })
      .filter((t) => Object.values(t).some((t) => t && t !== I[0] && t !== E[0]) || t.no || t.name);
  }
  function linksEd() {
    return `<h3>Tài liệu (link Google Drive, OneDrive…)</h3><div class="links" id="linksBox">${(xt.links || []).map((t, n) => `<div class="ln"><a href="${e(lt(t.url))}" target="_blank" rel="noopener">${e(t.name || t.url)}</a><span class="lb">${e(rt(t.url))}</span><button type="button" class="sm ghost" data-act="linkDel" data-i="${n}" aria-label="Bỏ link">✕</button></div>`).join("") || '<p class="hint">Chưa có tài liệu.</p>'}\n   <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;gap:6px;margin-top:4px"><input id="lnName" placeholder="Tên tài liệu"><input id="lnUrl" placeholder="https://drive.google.com/…" inputmode="url"><button type="button" class="sm" data-act="linkAdd">Thêm</button></div>\n   <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="sm" data-act="linkPaste">Dán link vừa copy</button><button type="button" class="sm" data-act="linkDrive">Chọn từ Google Drive</button></div></div>`;
  }
  function cmtEd() {
    return `<h3>Trao đổi</h3>${(xt.comments || []).length ? cmtView(xt.comments) : ""}<label class="fld wide"><span>Thêm ý kiến, ghi chú tiến độ (lưu kèm thời gian)</span><textarea name="_cmt" rows="2"></textarea></label>`;
  }
  function readForm() {
    const t = {};
    return (
      n("#fm [name]").forEach((n) => {
        n.name.startsWith("_") ||
          (t[n.name] =
            "checkbox" === n.type
              ? n.checked
              : n.hasAttribute("data-money")
                ? p(n.value)
                : n.hasAttribute("data-num")
                  ? u(n.value)
                  : n.value.trim());
      }),
      t
    );
  }
  function openDlg(n, e) {
    const a = t("#fm");
    ((a.className = "dlg" + (e ? " wide" : "")),
      (a.innerHTML = n),
      (t("#ov").hidden = !1),
      (Ct = !1),
      setTimeout(() => {
        const t = a.querySelector("input:not([type=checkbox]),select,textarea");
        t && t.focus();
      }, 40));
  }
  function closeDlg() {
    ((t("#ov").hidden = !0), (xt = null));
  }
  const jt = (t, n = "") =>
    `<div class="acts2">${t ? '<button type="button" class="ghost r" data-act="del">Xóa</button>' : ""}${n}<span class="sp"></span><button type="button" data-act="close">Đóng</button><button class="pri">Lưu</button></div>`;
  function formProject(t) {
    const n = !A.projects.some((n) => n.id === t.id);
    ((xt = { k: "projects", it: t, links: [...(t.links || [])] }),
      openDlg(
        `<h2>${n ? "Tạo dự án" : "Sửa dự án"}</h2>\n  ${fld("code", "Mã dự án", t.code, { req: 1, ph: "DA-001" })}${fld("name", "Tên dự án", t.name, { req: 1 })}\n  ${fld("owner", "Chủ đầu tư", t.owner)}${fld("location", "Địa điểm", t.location)}\n  ${fld("start", "Ngày bắt đầu", t.start, { t: "date" })}${fld("end", "Ngày kết thúc dự kiến", t.end, { t: "date" })}\n  ${fld("budget", "Tổng mức đầu tư (đồng)", t.budget, { t: "money" })}${fld("status", "Tình trạng", t.status || "Kế hoạch", { t: "select", opts: x })}\n  ${fld("fund", "Loại vốn", t.fund || "", { t: "select", opts: [["", "Chưa chọn"], ...FUNDS], help: "Dùng để lọc việc theo cột Áp dụng và chọn mẫu" })}${fld("color", "Màu nhận diện", t.color || S[A.projects.length % S.length][0], { t: "select", opts: S })}\n  ${fld("desc", "Ghi chú (quyết định phê duyệt, nguồn vốn…)", t.desc, { t: "textarea", wide: 1, rows: 2 })}\n  ${n ? '<label class="chk full"><input type="checkbox" name="useTpl" checked> Tạo sẵn danh sách công việc từ mẫu của Ban QLDA (mã 1.01–7.xx, chỉ lấy việc áp dụng cho loại vốn đã chọn, ngày chia theo thời gian dự án)</label>' : ""}\n  <h3>Thành viên tham gia</h3>${rowsEd(
          "members",
          [
            ["name", "Họ tên / đơn vị", "1.3fr"],
            ["role", "Vai trò", "1fr", "list", "dlRole"],
            ["phone", "Điện thoại", ".9fr"],
            ["email", "Email", "1fr"],
          ],
          t.members || [{ name: "Ban QLDA", role: "Chủ đầu tư / Ban QLDA" }],
        )}\n  ${Dt("dlRole", St)}${linksEd()}${jt(!n)}`,
        !0,
      ));
  }
  function formTask(t) {
    const n = !A.tasks.some((n) => n.id === t.id);
    xt = { k: "tasks", it: t, links: [...(t.links || [])], comments: [...(t.comments || [])] };
    const a = t.projectId,
      s = K(a).filter((n) => n.id !== t.id);
    openDlg(
      `<h2>${n ? "Thêm công việc" : "Sửa công việc"}</h2>\n  ${fld("title", "Tên công việc", t.title, { req: 1, wide: 1 })}\n  ${fld("projectId", "Dự án", a, { t: "select", opts: A.projects.map((t) => [t.id, t.name]) })}${fld("phase", "Hạng mục", t.phase, { list: "dlPhase" })}\n  ${fld("assignee", "Người làm", t.assignee, { list: "dlWho" })}${fld("code", "Mã công việc", t.code, { ph: "1.01", help: "Dạng hạng mục.số thứ tự (1.01, 1.02…). Không được trùng trong dự án." })}\n  ${fld("start", "Ngày bắt đầu", t.start, { t: "date" })}${fld("due", "Hạn hoàn thành", t.due, { t: "date" })}\n  ${fld("status", "Trạng thái", t.status || "Chưa làm", { t: "select", opts: k })}${fld("progress", "Tiến độ (%)", t.progress || 0, { t: "num" })}\n  ${fld("doneDate", "Ngày hoàn thành thực tế", t.doneDate, { t: "date", help: "Tự điền khi chuyển sang Hoàn thành" })}\n  <label class="chk" style="align-self:end"><input type="checkbox" name="important" ${t.important ? "checked" : ""}> Việc quan trọng</label>\n  ${fld("notes", "Mô tả, yêu cầu", t.notes, { t: "textarea", wide: 1 })}
  <h3>Tra cứu thủ tục</h3>${fld("stage", "Giai đoạn", t.stage || "", { t: "select", opts: [["", "Tự suy ra từ hạng mục" + (stageOf({ ...t, stage: "" }) ? " (" + stageOf({ ...t, stage: "" }) + ")" : "")], ...STAGES, ...(t.stage && !STAGES.includes(t.stage) ? [t.stage] : [])] })}${fld("appliesTo", "Áp dụng", t.appliesTo || "", { t: "select", opts: [["", "Chưa ghi"], ...APPLIES, ...(t.appliesTo && !APPLIES.includes(t.appliesTo) ? [t.appliesTo] : [])] })}
  ${fld("legalDeadline", "Thời hạn theo luật", t.legalDeadline, { ph: "Ví dụ: 10 ngày làm việc" })}${fld("agency", "Cơ quan", t.agency, { ph: "Cơ quan thẩm định, phê duyệt, cấp phép" })}
  ${fld("docs", "Hồ sơ cần có", t.docs, { t: "textarea", wide: 1, rows: 3 })}${fld("legalBasis", "Căn cứ pháp lý", t.legalBasis, { t: "textarea", wide: 1, rows: 2 })}
  <label class="chk full"><input type="checkbox" name="manual" ${t.manual ? "checked" : ""}> Đã sửa tay: khi đổi giai đoạn hiện tại, app không tự đổi trạng thái việc này <span class="hint">(bỏ chọn để app tự quản lại; đổi trạng thái bằng tay sẽ tự bật lại)</span></label>\n  <h3>Làm sau các việc (phụ thuộc)</h3><div class="deps">${
        s.length
          ? s
              .sort((t, n) => (t.phase || "").localeCompare(n.phase || "", "vi", { numeric: !0 }))
              .map(
                (n) =>
                  `<label class="chk"><input type="checkbox" name="_dep" value="${e(n.id)}" ${(t.deps || []).includes(n.id) ? "checked" : ""}> ${e(n.phase ? n.phase + " › " : "")}${e(n.title)}</label>`,
              )
              .join("")
          : '<span class="hint">Chưa có việc khác trong dự án.</span>'
      }</div>\n  ${linksEd()}${cmtEd()}${Dt(
        "dlPhase",
        K(a).map((t) => t.phase),
      )}${Dt("dlWho", people(a))}${jt(!n)}`,
      !0,
    );
  }
  function formContract(t) {
    const n = !A.contracts.some((n) => n.id === t.id);
    ((xt = { k: "contracts", it: t, links: [...(t.links || [])], comments: [...(t.comments || [])] }),
      openDlg(
        `<h2>${n ? "Thêm hợp đồng" : "Sửa hợp đồng"}</h2>\n  ${fld("projectId", "Dự án", t.projectId, { t: "select", opts: A.projects.map((t) => [t.id, t.name]) })}${fld("pkg", "Mã gói thầu", t.pkg, { ph: "XL-01" })}\n  ${fld("name", "Tên gói thầu", t.name, { req: 1, wide: 1 })}\n  ${fld("contractor", "Nhà thầu", t.contractor)}${fld("no", "Số hợp đồng", t.no, { req: 1 })}\n  ${fld("signDate", "Ngày ký", t.signDate, { t: "date" })}${fld("value", "Giá trị hợp đồng (đồng)", t.value, { t: "money" })}\n  ${fld("estimate", "Giá gói thầu (đồng)", t.estimate, { t: "money" })}${fld("advPct", "Tỷ lệ tạm ứng (%)", t.advPct, { t: "num" })}\n  ${fld("recPct", "Tỷ lệ thu hồi tạm ứng mỗi đợt (%)", t.recPct, { t: "num", help: "Để trống thì lấy bằng tỷ lệ tạm ứng" })}${fld("retPct", "Tỷ lệ giữ lại bảo hành (%)", t.retPct, { t: "num" })}\n  ${fld("start", "Ngày bắt đầu thực hiện", t.start, { t: "date" })}${fld("end", "Ngày kết thúc theo HĐ", t.end, { t: "date" })}\n  ${fld("note", "Ghi chú (phụ lục, điều chỉnh…)", t.note, { t: "textarea", wide: 1, rows: 2 })}\n  <h3>Bảo lãnh</h3>${rowsEd(
          "guarantees",
          [
            ["type", "Loại", "1.4fr", "select", I],
            ["no", "Số BL", ".9fr"],
            ["bank", "Ngân hàng", "1fr"],
            ["value", "Giá trị", "1fr", "money"],
            ["issue", "Phát hành", "1fr", "date"],
            ["expiry", "Hết hạn", "1fr", "date"],
            ["status", "Tình trạng", "1fr", "select", E],
          ],
          t.guarantees || [],
        )}\n  ${linksEd()}${cmtEd()}${jt(!n)}`,
        !0,
      ));
  }
  function formPay(t) {
    const n = q(t.contractId),
      a = !A.payments.some((n) => n.id === t.id);
    ((xt = {
      k: "payments",
      it: t,
      links: [...(t.links || [])],
      comments: [...(t.comments || [])],
      touched: {},
    }),
      openDlg(
        `<h2>${a ? "Thêm" : "Sửa"} ${"Tạm ứng" === t.kind ? "tạm ứng" : "đợt thanh toán"}<div class="lb" style="font-weight:400">HĐ ${e(n.no || "")} · ${e(n.name)} · ${e(n.contractor || "")}</div></h2>\n  ${fld("kind", "Loại", t.kind, { t: "select", opts: ["Thanh toán", "Tạm ứng"] })}${fld("no", "Đợt số", t.no, { t: "num" })}\n  ${fld("reqDate", "Ngày đề nghị", t.reqDate, { t: "date" })}${fld("docNo", "Số hồ sơ / văn bản đề nghị", t.docNo)}\n  ${fld("amount", "Giá trị đề nghị (đồng)", t.amount, { t: "money" })}${fld("approved", "Giá trị được duyệt (đồng)", t.approved, { t: "money", help: "Để trống thì lấy bằng giá trị đề nghị" })}\n  ${fld("recover", "Thu hồi tạm ứng (đồng)", t.recover, { t: "money", help: "Tự tính, sửa được" })}${fld("retention", "Giữ lại bảo hành (đồng)", t.retention, { t: "money", help: "Tự tính, sửa được" })}\n  ${fld("net", "Thực trả (đồng)", t.net, { t: "money", help: "Tự tính = được duyệt − thu hồi − giữ lại" })}${fld("status", "Trạng thái", t.status || "Đề nghị", { t: "select", opts: D })}\n  ${fld("paidDate", "Ngày chi", t.paidDate, { t: "date" })}${fld("note", "Ghi chú", t.note)}\n  <div class="calc" id="payCalc"></div>${linksEd()}${cmtEd()}${jt(!a)}`,
        !0,
      ),
      payCalc());
  }
  function payCalc() {
    if (!xt || "payments" !== xt.k) return;
    const n = q(xt.it.contractId),
      e = readForm(),
      a = calcPay(n, { ...xt.it, ...e });
    ["recover", "retention"].forEach((n) => {
      xt.touched[n] || (t("#f_" + n).value = h(a[n]));
    });
    const s = p(e.approved) || p(e.amount),
      i = xt.touched.recover ? p(e.recover) : a.recover,
      o = xt.touched.retention ? p(e.retention) : a.retention;
    xt.touched.net || (t("#f_net").value = h("Tạm ứng" === e.kind ? s : s - i - o));
    const c = cstat(n),
      r = c.ps.filter((t) => t.id !== xt.it.id && "Tạm ứng" !== t.kind && "Đề nghị" !== t.status),
      l = v(r, (t) => t.approved) + ("Tạm ứng" === e.kind ? 0 : s);
    t("#payCalc").innerHTML =
      `Giá trị HĐ <b>${h(n.value)}</b> · Lũy kế được duyệt sau đợt này <b class="${l > n.value && n.value ? "r" : ""}">${h(l)}</b> (${$(l, n.value)}%) · Còn lại <b>${h((+n.value || 0) - l)}</b><br>Tạm ứng chưa thu hồi trước đợt này: <b>${h(c.advOut + (xt.it.recover && !It() ? xt.it.recover : 0))}</b> · Tỷ lệ thu hồi ${u(n.recPct) || u(n.advPct)}% · Giữ lại BH ${u(n.retPct)}%${l > n.value && n.value ? '<br><b class="r">Cảnh báo: vượt giá trị hợp đồng.</b>' : ""}`;
  }
  const It = () => !A.payments.some((t) => t.id === xt.it.id);
  function formCash(t) {
    const n = !A.cash.some((n) => n.id === t.id);
    ((xt = { k: "cash", it: t, links: [...(t.links || [])], comments: [...(t.comments || [])] }),
      openDlg(
        `<h2>${n ? "Thêm" : "Sửa"} phiếu ${"Thu" === t.kind ? "thu" : "chi"}</h2>\n  ${fld("kind", "Loại", t.kind, { t: "select", opts: ["Thu", "Chi"] })}${fld("docNo", "Số phiếu", t.docNo, { req: 1, ph: "Thu" === t.kind ? "PT-001" : "PC-001" })}\n  ${fld("date", "Ngày", t.date || i(), { t: "date" })}${fld("amount", "Số tiền (đồng)", t.amount, { t: "money" })}\n  ${fld("category", "Khoản mục", t.category, { list: "dlCat" })}${fld("contractId", "Thuộc hợp đồng (nếu có)", t.contractId || "", { t: "select", opts: [["", "— Không —"], ...A.contracts.filter((n) => n.projectId === t.projectId).map((t) => [t.id, (t.no || "") + " · " + t.name])] })}\n  ${fld("desc", "Nội dung", t.desc, { wide: 1 })}${fld("note", "Ghi chú", t.note, { wide: 1 })}\n  ${Dt("dlCat", [...L.Thu, ...L.Chi, ...A.cash.map((t) => t.category)])}${linksEd()}${cmtEd()}${jt(!n)}`,
      ));
  }
  const Et = (t) => [
      ["proj:" + t, "Dự án (chung)"],
      ...K(t).map((t) => ["task:" + t.id, "Việc: " + t.title]),
      ...A.contracts
        .filter((n) => n.projectId === t)
        .map((t) => ["contract:" + t.id, "Hợp đồng " + (t.no || "") + " · " + t.name]),
      ...A.payments
        .filter((n) => n.projectId === t)
        .map((t) => [
          "pay:" + t.id,
          ("Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + t.no) + " – HĐ " + ((q(t.contractId) || {}).no || ""),
        ]),
      ...A.cash.filter((n) => n.projectId === t).map((t) => ["cash:" + t.id, "Phiếu " + t.docNo]),
    ],
    Lt = { proj: "projects", task: "tasks", contract: "contracts", pay: "payments", cash: "cash" };
  function srcOf(t) {
    const [n, e] = t.split(":"),
      a = Lt[n];
    return { col: a, it: (A[a] || []).find((t) => t.id === e) };
  }
  function formDocEdit(t) {
    const n = t.lastIndexOf("|"),
      a = t.slice(0, n),
      s = +t.slice(n + 1),
      { it: i } = srcOf(a),
      o = i && (i.links || [])[s];
    if (!o) return toast("Không tìm thấy tài liệu");
    const c = i.projectId || i.id;
    ((xt = { k: "docEdit", it: { act: a, i: s, l: o, projectId: c } }),
      openDlg(
        `<h2>Sửa tài liệu</h2>\n  ${fld("name", "Tên tài liệu", o.name || "", { wide: 1 })}${fld("url", "Link", o.url || "", { wide: 1 })}\n  ${fld("target", "Gắn vào", a, { t: "select", opts: Et(c), wide: 1, help: "Đổi mục này để chuyển tài liệu sang việc / hợp đồng / đợt thanh toán khác." })}\n  <div class="full" style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn sm" href="${e(lt(o.url))}" target="_blank" rel="noopener">Mở tài liệu</a><button type="button" class="sm" data-act="docPaste">Dán link mới</button></div>\n  <p class="full hint" style="margin:0">Xóa ở đây chỉ gỡ link khỏi app, tệp trên Drive vẫn còn nguyên.</p>\n  ${jt(!0)}`,
      ));
  }
  function saveDocEdit() {
    const t = readForm(),
      { act: n, i: e, l: a } = xt.it;
    if (!t.url || !/^https?:\/\//i.test(t.url)) return toast("Link phải bắt đầu bằng https://");
    const s = { ...a, name: t.name || "Tài liệu", url: t.url },
      { col: i, it: o } = srcOf(n),
      c = [...(o.links || [])];
    (t.target === n
      ? ((c[e] = s), B(i, { ...o, links: c }, "Sửa tài liệu: " + s.name))
      : (c.splice(e, 1), B(i, { ...o, links: c }, "Chuyển tài liệu: " + s.name), attachLinks(t.target, [s])),
      closeDlg(),
      toast("Đã lưu"));
  }
  function delDoc({ act: t, i: n, l: e }) {
    const { col: a, it: s } = srcOf(t);
    if (!s) return;
    const i = [...(s.links || [])];
    (i.splice(n, 1), B(a, { ...s, links: i }, "Gỡ tài liệu: " + (e.name || e.url)));
  }
  function formDoc(t, n = {}) {
    xt = { k: "doc", it: { projectId: t }, links: [] };
    const e = Et(t);
    openDlg(
      `<h2>Thêm tài liệu</h2>\n  ${n.share ? fld("projectId", "Dự án", t, { t: "select", opts: A.projects.map((t) => [t.id, t.name]), wide: 1 }) : ""}\n  ${fld("name", "Tên tài liệu", n.name || "", { wide: 1 })}${fld("url", "Link", n.url || "", { wide: 1, ph: "https://drive.google.com/…" })}\n  ${fld("target", "Gắn vào", n.target || "proj:" + t, { t: "select", opts: e, wide: 1 })}\n  <div class="full" style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="sm" data-act="docPaste">Dán link vừa copy</button><button type="button" class="sm" data-act="docDrive">Chọn từ Google Drive</button></div>\n  ${jt(!1)}`,
    );
  }
  function attachLinks(t, n) {
    const [e, a] = t.split(":"),
      s = { proj: "projects", task: "tasks", contract: "contracts", pay: "payments", cash: "cash" }[e],
      i = A[s].find((t) => t.id === a);
    if (!i) return;
    const o = { ...i, links: [...(i.links || []), ...n] };
    B(s, o, `Thêm ${n.length} tài liệu: ${n.map((t) => t.name).join(", ")}`);
  }
  t("#fm").addEventListener("submit", (e) => {
    if ((e.preventDefault(), !xt)) return;
    if ("docEdit" === xt.k) return saveDocEdit();
    if (!A[xt.k] && "doc" !== xt.k) return;
    const a = readForm(),
      s = xt.k,
      o = xt.it,
      r = "doc" !== s && !A[s].some((t) => t.id === o.id),
      l = t("#fm [name=_cmt]") ? t("#fm [name=_cmt]").value.trim() : "",
      d = { ...o, ...a, links: xt.links, updated: m() };
    xt.comments && ((d.comments = [...xt.comments]), l && d.comments.push({ at: m(), by: _(), text: l }));
    const u = (t, n) => !!t || (toast(n), !1);
    if ("projects" === s) {
      if (!u(a.code, "Nhập mã dự án") || !u(a.name, "Nhập tên dự án")) return;
      return A.projects.some((t) => t.id !== o.id && b(t.code) === b(a.code))
        ? toast("Mã dự án đã tồn tại")
        : ((d.members = readRows("members")),
          delete d.useTpl,
          B("projects", d, r ? "Tạo dự án " + d.name : "Sửa thông tin dự án"),
          r && a.useTpl ? applyTemplate(d) : remapRoles(d),
          closeDlg(),
          r && go("p/" + d.id + "/tong-quan"),
          toast("Đã lưu"));
    }
    if ("tasks" === s) {
      if (!u(a.title, "Nhập tên công việc")) return;
      d.code = String(a.code || "").trim();
      const nt = d.code && A.tasks.find((t) => t.id !== o.id && t.projectId === d.projectId && ck(t.code) === ck(d.code));
      if (nt) return toast(`Mã ${d.code} đã có trong dự án: “${nt.title}”. Hãy dùng mã khác.`, 5e3);
      ((d.stage = normStage(a.stage)), (d.appliesTo = normApplies(a.appliesTo)));
      const sc = r ? "Chưa làm" !== d.status : (o.status || "Chưa làm") !== d.status;
      ((d.manual = !!a.manual || sc), sc && (d.stageMark = ""));
      if (
        ((d.deps = n("#fm [name=_dep]:checked").map((t) => t.value)),
        (d.progress = f(+a.progress || 0, 0, 100)),
        "Hoàn thành" === d.status
          ? ((d.progress = 100), d.doneDate || d.stageMark || (d.doneDate = i()))
          : "Hoàn thành" !== o.status || a.doneDate || (d.doneDate = ""),
        d.start && d.due && d.due < d.start)
      )
        return toast("Hạn hoàn thành đang trước ngày bắt đầu");
      const t = [];
      (r ||
        (o.status !== d.status && t.push(`trạng thái ${o.status || "Chưa làm"} → ${d.status}`),
        (+o.progress || 0) !== d.progress &&
          "Hoàn thành" !== d.status &&
          t.push(`tiến độ ${o.progress || 0}% → ${d.progress}%`),
        o.due !== d.due && t.push(`hạn ${c(o.due) || "—"} → ${c(d.due) || "—"}`),
        o.assignee !== d.assignee && t.push(`người làm → ${d.assignee || "—"}`)),
        B(
          "tasks",
          d,
          r
            ? "Thêm công việc: " + d.title
            : `Sửa “${d.title}”${t.length ? ": " + t.join("; ") : ""}${l ? " · ý kiến: " + l : ""}`,
        ));
    }
    if ("contracts" === s) {
      if (!u(a.name, "Nhập tên gói thầu") || !u(a.no, "Nhập số hợp đồng")) return;
      if (A.contracts.some((t) => t.id !== o.id && b(t.no) === b(a.no)))
        return toast("Số hợp đồng đã tồn tại");
      ((d.guarantees = readRows("guarantees").map((t) => ({ ...t, status: t.status || "Còn hiệu lực" }))),
        B("contracts", d, (r ? "Thêm hợp đồng " : "Sửa hợp đồng ") + d.no + " – " + d.name),
        A.payments
          .filter((t) => t.contractId === d.id && t.projectId !== d.projectId)
          .forEach((t) => N.put("payments", { ...t, projectId: d.projectId })));
    }
    if ("payments" === s) {
      const t = q(o.contractId);
      ((d.no = Math.round(+a.no || 0)),
        (d.approved = p(a.approved) || p(a.amount)),
        "Đã chi" !== d.status || d.paidDate || (d.paidDate = i()));
      const n = ("Tạm ứng" === d.kind ? "Tạm ứng" : "Đợt " + d.no) + " HĐ " + (t.no || t.name);
      B("payments", d, (r ? "Thêm " : "Sửa ") + n + `: thực trả ${h(d.net)} đ, ${d.status}`);
    }
    if ("cash" === s) {
      if (!u(a.docNo, "Nhập số phiếu") || !u(a.amount, "Nhập số tiền")) return;
      B("cash", d, `${r ? "Thêm" : "Sửa"} phiếu ${d.kind.toLowerCase()} ${d.docNo}: ${h(d.amount)} đ`);
    }
    if ("deadlines" === s) {
      if (!u(a.date, "Chọn ngày hạn") || !u(a.title, "Nhập việc cần làm trước hạn")) return;
      ((d.type = hanType(a.type)), delete d.links);
      B("deadlines", d, `${r ? "Thêm" : "Sửa"} hạn ${c(d.date)}: ${d.title}${hanDone(d.status) ? " (xong)" : ""}`);
    }
    if ("appts" === s) {
      if (!u(a.title, "Nhập nội dung lịch hẹn")) return;
      B("appts", d, `${r ? "Thêm" : "Sửa"} lịch hẹn ${c(d.date)} ${d.time || ""}: ${d.title}`);
    }
    if ("doc" === s) {
      if (!a.url || !/^https?:\/\//i.test(a.url)) return toast("Dán link bắt đầu bằng https://");
      attachLinks(a.projectId && a.target.startsWith("proj:") ? "proj:" + a.projectId : a.target, [
        { name: a.name || "Tài liệu", url: a.url, at: m() },
      ]);
    }
    (closeDlg(), toast("Đã lưu"));
  });
  const St = [
      "Chủ đầu tư / Ban QLDA",
      "Nhà thầu thi công",
      "Tư vấn giám sát (TVGS)",
      "Tư vấn thiết kế",
      "Tư vấn thẩm tra",
      "Tư vấn đấu thầu",
      "Đơn vị khảo sát",
      "Đơn vị kiểm toán",
    ],
    Mt = [
      ["Nhà thầu thi công", ["nhà thầu", "xây lắp"]],
      ["TVGS", ["tvgs", "giám sát"]],
      ["Tư vấn thiết kế", ["thiết kế", "tvtk"]],
      ["Tư vấn thẩm tra", ["thẩm tra"]],
      ["Tư vấn đấu thầu", ["đấu thầu"]],
      ["Đơn vị khảo sát", ["khảo sát"]],
      ["Đơn vị kiểm toán", ["kiểm toán"]],
    ];
  function remapRoles(t) {
    const n = (t.members || []).filter((t) => t.name),
      e = new Set(n.map((t) => t.name)),
      a = K(t.id),
      s = [],
      i = [];
    (Mt.forEach(([t, o]) => {
      if (e.has(t)) return;
      const c = a.filter((n) => n.assignee === t);
      if (!c.length) return;
      const r = n.filter((t) => t.role && o.some((n) => b(t.role).includes(b(n))));
      1 === r.length
        ? (N.putMany(c.map((t) => ({ c: "tasks", it: { ...t, assignee: r[0].name, updated: m() } }))),
          s.push(`${c.length} việc của “${t}” → ${r[0].name}`))
        : r.length > 1 && i.push(`${t} (có ${r.length} thành viên cùng vai trò – hãy giao từng việc)`);
    }),
      s.length && log(t.id, "Giao lại việc theo thành viên: " + s.join("; ")),
      (s.length || i.length) &&
        setTimeout(
          () =>
            toast(
              [
                s.length ? "Đã giao lại: " + s.join("; ") : "",
                i.length ? "Chưa giao lại: " + i.join("; ") : "",
              ]
                .filter(Boolean)
                .join(" · "),
              7e3,
            ),
          300,
        ));
  }
  // Mẫu mới (template.js: TASK_TEMPLATE, 70 việc mã 1.01–7.07); không có thì dùng khung cũ
  function applyTemplate(t) {
    if (!Array.isArray(window.TASK_TEMPLATE) || !TASK_TEMPLATE.length) return applyTemplateOld(t);
    const n = t.start || i(),
      a = Math.max(30, l(n, t.end || d(n, 540))),
      s = { 1: [0, 15], 2: [15, 32], 3: [24, 37], 4: [30, 42], 5: [42, 90], 6: [88, 95], 7: [94, 100] },
      o = TASK_TEMPLATE.filter((n) => appliesOK(n, t.fund || "")),
      c = {},
      r = {};
    (o.forEach((t) => {
      ((c[phaseNo(t)] = c[phaseNo(t)] || []).push(t), (r[ck(t.code)] = g()));
    }),
      N.putMany(
        o.map((e) => {
          const i = phaseNo(e),
            o = c[i],
            h = o.indexOf(e),
            [p, u] = s[i] || [0, 100],
            f = Math.round((a * (p + ((u - p) * h) / o.length)) / 100),
            v = Math.round((a * (p + ((u - p) * (h + 1)) / o.length)) / 100);
          return {
            c: "tasks",
            it: {
              id: r[ck(e.code)],
              projectId: t.id,
              code: e.code,
              phase: e.phase,
              title: e.title,
              assignee: e.assignee || "",
              status: "Chưa làm",
              progress: 0,
              start: d(n, f),
              due: d(n, Math.max(f, v - 1)),
              deps: (e.deps || []).map((t) => r[ck(t)]).filter(Boolean),
              stage: e.stage || "",
              appliesTo: e.appliesTo || "",
              legalDeadline: e.legalDeadline || "",
              agency: e.agency || "",
              docs: e.docs || "",
              legalBasis: e.legalBasis || "",
              notes: e.notes || "",
              links: [],
              comments: [],
              updated: m(),
            },
          };
        }),
      ),
      log(t.id, `Tạo ${o.length} công việc từ mẫu Ban QLDA${t.fund ? " (" + t.fund + ")" : ""}`));
  }
  function applyTemplateOld(t) {
    const n = t.start || i(),
      e = t.end || d(n, 540),
      a = Math.max(30, l(n, e)),
      s = [];
    let o = null;
    (PROJECT_TEMPLATE.forEach(([e, i]) => {
      ((o = null),
        i.forEach(([i, c, r, l], h) => {
          const p = {
            id: g(),
            projectId: t.id,
            phase: e,
            title: i,
            assignee: l,
            status: "Chưa làm",
            progress: 0,
            start: d(n, Math.round((a * c) / 100)),
            due: d(n, Math.max(Math.round((a * c) / 100), Math.round((a * r) / 100) - 1)),
            deps: o ? [o] : [],
            code: e[0] + "." + (h + 1),
            updated: m(),
          };
          (s.push({ c: "tasks", it: p }), (o = p.id));
        }));
    }),
      N.putMany(s),
      log(t.id, `Tạo ${s.length} công việc từ khung mẫu Ban QLDA`));
  }
  async function pasteLink() {
    try {
      const t = ((await navigator.clipboard.readText()).trim().match(/https?:\/\/\S+/) || [])[0];
      return t || (toast("Chưa thấy link trong bộ nhớ tạm. Hãy copy link trước, hoặc dán vào ô Link."), null);
    } catch (t) {
      return (toast("Thiết bị không cho đọc bộ nhớ tạm – hãy dán (giữ ngón tay / Ctrl+V) vào ô Link"), null);
    }
  }
  let Ht = null,
    Nt = 0;
  async function pickDrive() {
    if (!y.googleApiKey || !y.googleClientId)
      return (toast("Chưa bật khung chọn Google Drive (hướng dẫn mục 3). Tạm thời hãy dán link.", 4e3), []);
    try {
      return (
        await loadScript("https://apis.google.com/js/api.js"),
        await loadScript("https://accounts.google.com/gsi/client"),
        await new Promise((t) => gapi.load("picker", t)),
        (!Ht || Date.now() - Nt > 3e6) &&
          (Ht = await new Promise((t, n) => {
            google.accounts.oauth2
              .initTokenClient({
                client_id: y.googleClientId,
                scope: "https://www.googleapis.com/auth/drive.file",
                callback: (e) => (e.error ? n(e) : t(e.access_token)),
                error_callback: n,
              })
              .requestAccessToken({ prompt: "" });
          })),
        (Nt = Date.now()),
        await new Promise((t) => {
          const n = google.picker,
            e = n.DocsViewMode.LIST,
            a = (() => {
              try {
                return localStorage.getItem("qlda:lastFolder") || "root";
              } catch (t) {
                return "root";
              }
            })(),
            s = new n.DocsView(n.ViewId.DOCS)
              .setMode(e)
              .setIncludeFolders(!0)
              .setParent(a)
              .setLabel("root" === a ? "Drive của tôi" : "Thư mục lần trước"),
            i = new n.PickerBuilder().addView(s);
          ("root" !== a &&
            i.addView(
              new n.DocsView(n.ViewId.DOCS)
                .setMode(e)
                .setIncludeFolders(!0)
                .setParent("root")
                .setLabel("Drive của tôi"),
            ),
            i
              .addView(new n.DocsView(n.ViewId.DOCS).setMode(e).setLabel("Tìm / gần đây"))
              .addView(
                new n.DocsView(n.ViewId.DOCS)
                  .setMode(e)
                  .setIncludeFolders(!0)
                  .setOwnedByMe(!1)
                  .setLabel("Được chia sẻ"),
              )
              .addView(
                new n.DocsView(n.ViewId.DOCS)
                  .setMode(e)
                  .setEnableDrives(!0)
                  .setIncludeFolders(!0)
                  .setLabel("Drive dùng chung"),
              )
              .addView(
                new n.DocsView(n.ViewId.FOLDERS)
                  .setMode(e)
                  .setParent("root")
                  .setSelectFolderEnabled(!0)
                  .setLabel("Chọn cả thư mục"),
              ),
            i
              .enableFeature(google.picker.Feature.MULTISELECT_ENABLED)
              .setOAuthToken(Ht)
              .setDeveloperKey(y.googleApiKey)
              .setAppId(y.googleAppId || "")
              .setLocale("vi")
              .setCallback((n) => {
                if (n.action === google.picker.Action.PICKED)
                  try {
                    const t = n.docs[0] && n.docs[0].parentId;
                    t && localStorage.setItem("qlda:lastFolder", t);
                  } catch (t) {}
                n.action === google.picker.Action.PICKED
                  ? t(n.docs.map((t) => ({ name: t.name, url: t.url, at: m() })))
                  : n.action === google.picker.Action.CANCEL && t([]);
              })
              .build()
              .setVisible(!0));
        })
      );
    } catch (t) {
      return (toast("Không mở được Google Drive: " + (t.message || t.type || t.error || t), 5e3), []);
    }
  }
  function refreshLinks() {
    const n = t("#linksBox");
    if (!n) return;
    const e = document.createElement("div");
    ((e.innerHTML = linksEd()), n.replaceWith(e.querySelector("#linksBox")));
  }
  const At = (t) => EXCEL_SPEC.find((n) => n.sheet === t);
  function cellDate(t) {
    if (null == t || "" === t) return "";
    if (t instanceof Date) return s(new Date(t.getTime() + 432e5));
    if ("number" == typeof t) {
      const n = new Date(Math.round(864e5 * (t - 25569)));
      return s(new Date(n.getTime() + 6e4 * n.getTimezoneOffset()));
    }
    const n = String(t).trim();
    let e;
    return (e = n.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/))
      ? e[3] + "-" + a(e[2]) + "-" + a(e[1])
      : (e = n.match(/^(\d{4})-(\d{2})-(\d{2})/))
        ? e[0]
        : "";
  }
  function readSheet(t, n) {
    const e = t.SheetNames.find((t) => b(t) === b(n.sheet));
    if (!e) return null;
    const a = XLSX.utils.sheet_to_json(t.Sheets[e], { header: 1, defval: "", raw: !0, blankrows: !1 }),
      w = XLSX.utils.sheet_to_json(t.Sheets[e], { header: 1, defval: "", raw: !1, blankrows: !1 }),
      s = a.findIndex((t) => t.some((t) => n.fields.some((n) => b(t) === b(n[1]))));
    if (s < 0) return [];
    const i = a[s].map((t) => n.fields.find((n) => b(t) === b(n[1])));
    return a
      .slice(s + 1)
      .map((t, n) => {
        const e = { _row: s + n + 2 },
          o = w[s + 1 + n] || [];
        return (
          i.forEach((n, a) => {
            if (!n) return;
            const s = t[a];
            e[n[0]] =
              "date" === n[3]
                ? cellDate(s)
                : "money" === n[3]
                  ? "" === s
                    ? ""
                    : p(s)
                  : "num" === n[3]
                    ? "" === s
                      ? ""
                      : u(s)
                    : String("number" == typeof s && null != o[a] && "" !== o[a] ? o[a] : (s ?? "")).trim();
          }),
          e
        );
      })
      .filter((t) => Object.keys(t).some((n) => "_row" !== n && "" !== t[n]));
  }
  const Pt = (t, n) => {
    const e = { ...t };
    return (
      Object.entries(n).forEach(([t, n]) => {
        t.startsWith("_") || "" === n || null == n || (e[t] = n);
      }),
      e
    );
  };
  function planImport(t) {
    const n = { ops: [], stat: {}, err: [] },
      e = m(),
      a = new Map(A.projects.map((t) => [b(t.code), { ...t }])),
      s = new Map(A.contracts.map((t) => [b(t.no), { ...t, guarantees: [...(t.guarantees || [])] }])),
      o = new Set(),
      c = new Set(),
      r = (t) => (n.stat[t] = n.stat[t] || { add: 0, upd: 0, err: 0 }),
      l = (t, e, a) => {
        (r(t).err++, n.err.push(`${t} – dòng ${e}: ${a}`));
      };
    ((readSheet(t, At("Dự án")) || []).forEach((t) => {
      if (!t.code || (!t.name && !a.has(b(t.code)))) return l("Dự án", t._row, "thiếu mã hoặc tên dự án");
      const n = a.get(b(t.code)),
        s = Pt(
          n || {
            id: g(),
            status: "Kế hoạch",
            color: S[(A.projects.length + a.size) % S.length][0],
            members: [{ name: "Ban QLDA", role: "Chủ đầu tư / Ban QLDA" }],
            links: [],
          },
          t,
        );
      ((s.status = x.includes(s.status) ? s.status : "Kế hoạch"),
        s.fund && (s.fund = FUNDS.find((t) => t === normApplies(s.fund)) || ""),
        (s.updated = e),
        a.set(b(t.code), s),
        o.add(b(t.code)),
        r("Dự án")[n ? "upd" : "add"]++);
    }),
      (readSheet(t, At("Hợp đồng")) || []).forEach((t) => {
        const n = a.get(b(t._pcode));
        if (!n) return l("Hợp đồng", t._row, `không thấy mã dự án “${t._pcode}”`);
        if (!t.no) return l("Hợp đồng", t._row, "thiếu số hợp đồng");
        const i = s.get(b(t.no));
        if (!i && !t.name) return l("Hợp đồng", t._row, "thiếu tên gói thầu");
        const o = Pt(i || { id: g(), guarantees: [], links: [], comments: [] }, t);
        ((o.projectId = n.id),
          (o.updated = e),
          s.set(b(t.no), o),
          c.add(b(t.no)),
          r("Hợp đồng")[i ? "upd" : "add"]++);
      }),
      (readSheet(t, At("Bảo lãnh")) || []).forEach((t) => {
        const n = s.get(b(t._cno));
        if (!n) return l("Bảo lãnh", t._row, `không thấy số hợp đồng “${t._cno}”`);
        if (!t.no) return l("Bảo lãnh", t._row, "thiếu số bảo lãnh");
        const e = n.guarantees.findIndex((n) => b(n.no) === b(t.no)),
          a = Pt(e >= 0 ? n.guarantees[e] : { status: "Còn hiệu lực" }, t);
        ((a.type = I.find((t) => b(t) === b(a.type)) || a.type || I[0]),
          (a.status = E.find((t) => b(t) === b(a.status)) || "Còn hiệu lực"),
          e >= 0 ? (n.guarantees[e] = a) : n.guarantees.push(a),
          c.add(b(t._cno)),
          r("Bảo lãnh")[e >= 0 ? "upd" : "add"]++);
      }));
    const d = A.payments.map((t) => ({ ...t })),
      h = [];
    (readSheet(t, At("Thanh toán")) || []).forEach((t) => {
      const n = s.get(b(t._cno));
      if (!n) return l("Thanh toán", t._row, `không thấy số hợp đồng “${t._cno}”`);
      const a = b(t.kind).startsWith("tam") ? "Tạm ứng" : "Thanh toán",
        i = Math.round(+t.no || ("Tạm ứng" === a ? 1 : 0));
      if (!i) return l("Thanh toán", t._row, "thiếu số đợt");
      let o = d.find((t) => t.contractId === n.id && t.kind === a && +t.no === i);
      const c = Pt(o || { id: g(), links: [], comments: [] }, t);
      (Object.assign(c, { contractId: n.id, projectId: n.projectId, kind: a, no: i, updated: e }),
        (c.status =
          D.find((n) => b(n) === b(t.status)) ||
          (o && !t.status ? o.status : c.paidDate ? "Đã chi" : "Đề nghị")),
        (c._fill = {
          recover: "" === t.recover,
          retention: "" === t.retention,
          net: "" === t.net,
          approved: "" === t.approved,
        }),
        o ? Object.assign(o, c) : (d.push(c), h.push(c.id)),
        r("Thanh toán")[o ? "upd" : "add"]++);
    });
    const $ = A.tasks.map((t) => ({ ...t })),
      T = [],
      y = new Map();
    ((readSheet(t, At("Công việc")) || []).forEach((t) => {
      const n = a.get(b(t._pcode));
      if (!n) return l("Công việc", t._row, `không thấy mã dự án “${t._pcode}”`);
      t.code = String(t.code ?? "").trim();
      const s = String(t._oldcode ?? "").trim(),
        o = (t) => (t ? $.find((e) => e.projectId === n.id && ck(e.code) === ck(t)) : null),
        h = () =>
          $.find((e) => e.projectId === n.id && !e.code && b(e.phase) + b(e.title) === b(t.phase) + b(t.title)),
        p = n.id + "|" + ck(t.code);
      if (t.code && y.has(p)) return l("Công việc", t._row, `trùng mã ${t.code} với dòng ${y.get(p)} trong file`);
      let c;
      if (s && t.code && ck(s) !== ck(t.code)) {
        const e = o(s),
          a = o(t.code);
        if (e && a && e !== a) return l("Công việc", t._row, `mã mới ${t.code} đã có việc khác (“${a.title}”)`);
        if (((c = e || a), !c)) return l("Công việc", t._row, `không thấy việc có mã cũ ${s}`);
      } else c = t.code || s ? o(t.code || s) || h() : h();
      if (!c && !t.title) return l("Công việc", t._row, "thiếu tên công việc");
      (t.code && y.set(p, t._row),
        fillFromNotes(t, c),
        t.stage && (t.stage = normStage(t.stage)),
        t.appliesTo && (t.appliesTo = normApplies(t.appliesTo)));
      const u = Pt(c || { id: g(), status: "Chưa làm", progress: 0, deps: [], links: [], comments: [] }, t);
      ((u.projectId = n.id),
        (u.status = k.find((t) => b(t) === b(u.status)) || "Chưa làm"),
        (u.progress = f(+u.progress || 0, 0, 100)),
        "Hoàn thành" === u.status &&
          ((u.progress = 100), (u.stageMark && !t.doneDate) || (u.doneDate = u.doneDate || u.due || i())),
        (u.updated = e));
      // Sửa lỗi cũ: đánh dấu và gắn "Làm sau" trên chính việc đang có (trước đây chỉ gắn lên bản sao nên cập nhật không được lưu)
      const v = c ? Object.assign(c, u) : ($.push(u), u);
      (t._deps && T.push([v, t._deps]), (v._touch = 1), r("Công việc")[c ? "upd" : "add"]++);
    }),
      T.forEach(([t, n]) => {
        t.deps = String(n)
          .split(/[,;]/)
          .map((t) => ck(t))
          .filter(Boolean)
          .map((n) => ($.find((e) => e.projectId === t.projectId && ck(e.code) === n) || {}).id)
          .filter(Boolean);
      }));
    const w = A.cash.map((t) => ({ ...t }));
    (readSheet(t, At("Thu chi")) || []).forEach((t) => {
      const n = a.get(b(t._pcode));
      if (!n) return l("Thu chi", t._row, `không thấy mã dự án “${t._pcode}”`);
      if (!t.docNo) return l("Thu chi", t._row, "thiếu số phiếu");
      const o = w.find((e) => e.projectId === n.id && b(e.docNo) === b(t.docNo)),
        c = Pt(o || { id: g(), links: [], comments: [] }, t);
      ((c.projectId = n.id), (c.kind = b(t.kind || c.kind).startsWith("thu") ? "Thu" : "Chi"));
      const d = t._cno ? s.get(b(t._cno)) : null;
      (d && (c.contractId = d.id),
        (c.date = c.date || i()),
        (c.updated = e),
        ((o ? Object.assign(o, c) : (w.push(c), c))._touch = 1),
        r("Thu chi")[o ? "upd" : "add"]++);
    });
    return (
      d
        .filter((t) => t._fill)
        .sort((t, n) => ("Tạm ứng" === t.kind ? -1 : 1) - ("Tạm ứng" === n.kind ? -1 : 1) || t.no - n.no)
        .forEach((t) => {
          const e = [...s.values()].find((n) => n.id === t.contractId),
            a = t._fill;
          delete t._fill;
          const i = d.filter(
              (n) => n.contractId === e.id && n.id !== t.id && ("Tạm ứng" === n.kind || n.no < t.no),
            ),
            o = (a.approved ? 0 : p(t.approved)) || p(t.amount);
          if ((a.approved && (t.approved = o), "Tạm ứng" === t.kind))
            (a.recover && (t.recover = 0), a.retention && (t.retention = 0), a.net && (t.net = o));
          else {
            const n =
              v(
                i.filter((t) => "Tạm ứng" === t.kind),
                (t) => t.net,
              ) -
              v(
                i.filter((t) => "Tạm ứng" !== t.kind),
                (t) => t.recover,
              );
            (a.recover &&
              (t.recover = Math.min(Math.round((o * (u(e.recPct) || u(e.advPct))) / 100), Math.max(0, n))),
              a.retention && (t.retention = Math.round((o * u(e.retPct)) / 100)),
              a.net && (t.net = o - p(t.recover) - p(t.retention)));
          }
          n.ops.push({ c: "payments", it: t });
        }),
      o.forEach((t) => n.ops.push({ c: "projects", it: a.get(t) })),
      c.forEach((t) => n.ops.push({ c: "contracts", it: s.get(t) })),
      $.filter((t) => t._touch).forEach((t) => {
        (delete t._touch, n.ops.push({ c: "tasks", it: t }));
      }),
      w
        .filter((t) => t._touch)
        .forEach((t) => {
          (delete t._touch, n.ops.push({ c: "cash", it: t }));
        }),
      n
    );
  }
  async function doImport(t) {
    if (!window.XLSX) return toast("Đang tải thư viện Excel, thử lại sau vài giây");
    let n;
    try {
      n = XLSX.read(await t.arrayBuffer(), { type: "array", cellDates: !0 });
    } catch (t) {
      return toast("Không đọc được file: " + t.message);
    }
    const a = planImport(n),
      s = Object.keys(a.stat);
    if (!s.length)
      return toast(
        "Không thấy sheet nào đúng mẫu (Dự án, Hợp đồng, Bảo lãnh, Thanh toán, Công việc, Thu chi)",
        5e3,
      );
    ((xt = { k: "import", R: a }),
      openDlg(
        `<h2>Xem trước dữ liệu nhập<div class="lb" style="font-weight:400">${e(t.name)}</div></h2>\n  <div class="full scroll"><table><thead><tr><th>Sheet</th><th class="n">Thêm mới</th><th class="n">Cập nhật</th><th class="n">Lỗi, bỏ qua</th></tr></thead><tbody>${s.map((t) => `<tr><td>${t}</td><td class="n">${a.stat[t].add}</td><td class="n">${a.stat[t].upd}</td><td class="n ${a.stat[t].err ? "r" : ""}">${a.stat[t].err}</td></tr>`).join("")}</tbody></table></div>\n  ${a.err.length ? `<div class="full"><b class="r">Các dòng không nhập được:</b><ul style="margin:4px 0;font-size:13px;max-height:180px;overflow:auto">${a.err.map((t) => `<li>${e(t)}</li>`).join("")}</ul></div>` : ""}\n  <p class="full hint">Thanh toán: ô thu hồi tạm ứng, giữ lại bảo hành, thực trả nếu để trống sẽ được app tự tính theo tỷ lệ trong hợp đồng.</p>\n  <div class="acts2"><span class="sp"></span><button type="button" data-act="close">Hủy</button><button type="button" class="pri" data-act="importGo" ${a.ops.length ? "" : "disabled"}>Nhập ${a.ops.length} mục</button></div>`,
      ));
  }
  function exportXlsx(t) {
    if (!window.XLSX) return toast("Đang tải thư viện Excel, thử lại sau vài giây");
    const n = XLSX.utils.book_new(),
      e = (t) => (G(t) || {}).code || "",
      a = (t) => (q(t) || {}).no || "",
      s = {
        "Dự án": A.projects,
        "Hợp đồng": A.contracts.map((t) => ({ ...t, _pcode: e(t.projectId) })),
        "Bảo lãnh": A.contracts.flatMap((t) => (t.guarantees || []).map((n) => ({ ...n, _cno: t.no }))),
        "Thanh toán": A.payments
          .map((t) => ({ ...t, _cno: a(t.contractId) }))
          .sort(
            (t, n) =>
              t._cno.localeCompare(n._cno) ||
              ("Tạm ứng" === t.kind ? -1 : 1) - ("Tạm ứng" === n.kind ? -1 : 1) ||
              t.no - n.no,
          ),
        "Công việc": A.tasks
          .map((t) => ({
            ...t,
            _pcode: e(t.projectId),
            _deps: (t.deps || [])
              .map((t) => (A.tasks.find((n) => n.id === t) || {}).code)
              .filter(Boolean)
              .join(", "),
          }))
          .sort(
            (t, n) =>
              t._pcode.localeCompare(n._pcode) ||
              (t.phase || "").localeCompare(n.phase || "", "vi", { numeric: !0 }) ||
              cmpCode(t.code, n.code),
          ),
        "Thu chi": A.cash.map((t) => ({ ...t, _pcode: e(t.projectId), _cno: a(t.contractId) })),
      };
    (EXCEL_SPEC.forEach((e) => {
      const a = t ? [] : s[e.sheet],
        i = [
          e.fields.map((t) => t[1] + (t[2] ? " *" : "")),
          ...a.map((t) =>
            e.fields.map((n) => {
              const e = t[n[0]];
              return "date" === n[3]
                ? c(e)
                : "money" === n[3]
                  ? "" === e || null == e
                    ? ""
                    : Math.round(+e || 0)
                  : (e ?? "");
            }),
          ),
        ],
        o = XLSX.utils.aoa_to_sheet(i);
      ((o["!cols"] = e.fields.map((t) => ({ wch: Math.max(12, t[1].length + 3) }))),
        e.fields.forEach((t, n) => {
          if ("money" === t[3])
            for (let t = 1; t < i.length; t++) {
              const e = XLSX.utils.encode_cell({ r: t, c: n });
              o[e] && "number" == typeof o[e].v && (o[e].z = "#,##0");
            }
        }),
        XLSX.utils.book_append_sheet(n, o, e.sheet));
    }),
      XLSX.writeFile(n, t ? "QLDA-mau-nhap-lieu.xlsx" : `QLDA-du-lieu-${i()}.xlsx`));
  }
  function moveTask(t, n) {
    if (!t || t.status === n) return;
    const e = { ...t, status: n, manual: !0, stageMark: "", updated: m() };
    ("Hoàn thành" === n
      ? ((e.progress = 100), (e.doneDate = e.doneDate || i()))
      : "Hoàn thành" === t.status && (e.doneDate = ""),
      B("tasks", e, `“${t.title}”: ${t.status || "Chưa làm"} → ${n}`));
  }
  function showErr(n) {
    t("#err").textContent =
      {
        "auth/invalid-credential": "Sai email hoặc mật khẩu.",
        "auth/wrong-password": "Sai mật khẩu.",
        "auth/user-not-found": "Chưa có tài khoản với email này.",
        "auth/email-already-in-use": "Email này đã có tài khoản – hãy đăng nhập.",
        "auth/weak-password": "Mật khẩu cần ít nhất 6 ký tự.",
        "auth/invalid-email": "Email không hợp lệ.",
        "auth/popup-closed-by-user": "Đã đóng cửa sổ đăng nhập.",
        "auth/unauthorized-domain":
          "Tên miền app chưa được cho phép trong Firebase (hướng dẫn mục 2, bước thêm tên miền).",
        "auth/network-request-failed": "Không có mạng.",
      }[n.code] ||
      n.message ||
      String(n);
  }
  (document.addEventListener("click", async (e) => {
    const a = e.target.closest(
      "[data-act],[data-go],[data-task],[data-pay],[data-cash],[data-appt],[data-open],[data-who],[data-day],[data-han]",
    );
    if (!a) return;
    if (a.closest("#fm") && !a.dataset.act) return;
    const s = a.dataset.act;
    if (void 0 !== a.dataset.go && !s) return (e.preventDefault(), go(a.dataset.go));
    if (a.dataset.open) {
      e.preventDefault();
      const [t, n] = a.dataset.open.split(":");
      if ("proj" === t) return formProject(G(n));
      if ("task" === t) return formTask(A.tasks.find((t) => t.id === n));
      if ("contract" === t) return go(`p/${q(n).projectId}/hop-dong/${n}`);
      if ("pay" === t) return formPay(A.payments.find((t) => t.id === n));
      if ("cash" === t) return formCash(A.cash.find((t) => t.id === n));
    }
    if (a.dataset.task && !s && !e.target.closest("button")) {
      const t = A.tasks.find((t) => t.id === a.dataset.task);
      return void (t && formTask(t));
    }
    if (a.dataset.pay && !s && !e.target.closest("button")) {
      const t = A.payments.find((t) => t.id === a.dataset.pay);
      return void (t && formPay(t));
    }
    if (a.dataset.appt && !s) {
      const t = (A.appts || []).find((t) => t.id === a.dataset.appt);
      return void (t && formAppt(t));
    }
    if (a.dataset.cash && !s) {
      const t = A.cash.find((t) => t.id === a.dataset.cash);
      return void (t && formCash(t));
    }
    if (void 0 !== a.dataset.who && !s)
      return go(`p/${Y.pid}/danh-sach${a.dataset.who ? "/" + encodeURIComponent(a.dataset.who) : ""}`);
    if (a.dataset.day && !s)
      return Y.pid || A.projects.length
        ? formTask({
            id: g(),
            projectId: Y.pid || A.projects[0].id,
            status: "Chưa làm",
            due: a.dataset.day,
            start: a.dataset.day,
          })
        : toast("Hãy tạo dự án trước");
    if (a.dataset.han && !s) return hanOpen(a.dataset.han);
    const o = Y.pid;
    switch (s) {
      case "newHan":
        return formHan({ id: g(), projectId: o || hanFilt().p || (A.projects[0] || {}).id || "", status: "Chưa xong", type: "khac" });
      case "newProj":
        return formProject({ id: g(), start: i(), status: "Kế hoạch" });
      case "editProj":
        return formProject(G(o));
      case "newTask":
        return A.projects.length
          ? formTask({
              id: g(),
              projectId: o || A.projects[0].id,
              phase: a.dataset.phase || "",
              status: "Chưa làm",
              start: i(),
              assignee: W.who || "",
            })
          : toast("Hãy tạo dự án trước");
      case "newContract":
        return formContract({ id: g(), projectId: o, guarantees: [], retPct: 5 });
      case "editContract":
        return formContract(q(a.dataset.id));
      case "newPay": {
        const t = q(a.dataset.id),
          n = a.dataset.kind,
          e = A.payments.filter((e) => e.contractId === t.id && e.kind === n);
        return formPay({
          id: g(),
          contractId: t.id,
          projectId: t.projectId,
          kind: n,
          no: e.length ? Math.max(...e.map((t) => +t.no || 0)) + 1 : 1,
          reqDate: i(),
          status: "Đề nghị",
          amount: ("Tạm ứng" === n && Math.round(((+t.value || 0) * u(t.advPct)) / 100)) || "",
        });
      }
      case "payStep": {
        const t = A.payments.find((t) => t.id === a.dataset.id),
          n = { ...t, status: "Đề nghị" === t.status ? "Đã duyệt" : "Đã chi", updated: m() };
        return (
          "Đã chi" !== n.status || n.paidDate || (n.paidDate = i()),
          B(
            "payments",
            n,
            `${"Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + t.no} HĐ ${(q(t.contractId) || {}).no || ""}: ${t.status} → ${n.status}`,
          )
        );
      }
      case "newCash":
        return formCash({ id: g(), projectId: o, kind: a.dataset.kind, date: i() });
      case "newDoc":
        return formDoc(o);
      case "voice":
        return A.projects.length ? openVoiceDlg() : toast("Tạo dự án trước đã");
      case "micGo":
        return micToggle();
      case "voiceGo":
        return voiceGo();
      case "saveGemini": {
        const n = (t("#gemKey").value || "").trim();
        return n && !/^[\w.-]{20,}$/.test(n)
          ? toast("Mã không hợp lệ – hãy copy lại nguyên mã, không có dấu cách")
          : (n ? N.put("settings", { id: "geminiKey", value: n }) : N.del("settings", "geminiKey"),
            render(),
            toast(n ? "Đã lưu mã Gemini (dùng chung mọi máy)" : "Đã xóa mã Gemini"));
      }
      case "editDoc":
        return formDocEdit(a.dataset.id);
      case "newAppt":
        return formAppt({
          id: g(),
          projectId: o || (1 === A.projects.length ? A.projects[0].id : ""),
          date: i(),
          time: "08:00",
          title: "",
        });
      case "pasteAppt": {
        let t = "";
        try {
          t = (await navigator.clipboard.readText()) || "";
        } catch (t) {}
        return t.trim().length > 15 && /\d/.test(t) ? handleParsed(splitInvites(t, o)) : openPasteDlg(t);
      }
      case "parseAppt":
        return handleParsed(splitInvites(t("#pasteTxt").value, o));
      case "saveAppts": {
        const t = xt.list,
          e = n("#fm [name=_pick]:checked").map((n) => t[+n.value]);
        return (
          closeDlg(),
          e.forEach((t) =>
            B("appts", { ...t, updated: m() }, `Thêm lịch hẹn ${c(t.date)} ${t.time || ""}: ${t.title}`),
          ),
          toast(`Đã lưu ${e.length} lịch hẹn`)
        );
      }
      case "apptGcal": {
        const t = { ...xt.it, ...readForm() };
        return window.open(gcalUrl(t), "_blank");
      }
      case "apptIcs":
        return downloadIcs({ ...xt.it, ...readForm() });
      case "apptMap": {
        const t = readForm().location;
        return t
          ? window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(t), "_blank")
          : toast("Chưa có địa điểm");
      }
      case "stage": {
        const t = G(o);
        return t ? formStage(t) : void 0;
      }
      case "stageSave":
      case "stageGo": {
        const n = G(xt.it.id),
          e = t("#f_curPhase").value,
          a = t("#f_curTask").value;
        if (!n) return closeDlg();
        const i = applyStage(n, e, a, "stageGo" === s);
        return (closeDlg(), toast("stageGo" === s ? `Đã đánh dấu ${i} việc là Hoàn thành` : "Đã lưu giai đoạn hiện tại", 4e3));
      }
      case "stageUndo": {
        const t = G(o);
        return void (t && undoStage(t));
      }
      case "unmanualAll": {
        const n = G(xt.it.id),
          e = K(n.id).filter((t) => t.manual);
        return (
          N.putMany(e.map((t) => ({ c: "tasks", it: { ...t, manual: !1, updated: m() } }))),
          log(n.id, `Bỏ đánh dấu tay ${e.length} việc`),
          toast(`Đã bỏ đánh dấu tay ${e.length} việc`),
          void setTimeout(() => formStage(G(n.id), t("#f_curPhase").value, t("#f_curTask").value), 50)
        );
      }
      case "delCancel": {
        const t = K(o).filter((t) => "Hủy" === t.status);
        return (
          (xt = { k: "delCancel", it: G(o) }),
          void openDlg(
            `<h2>Xóa ${t.length} việc đã hủy?</h2><ul class="full" style="margin:0;font-size:13px;max-height:260px;overflow:auto">${t.map((t) => `<li>${esc((t.code ? t.code + " · " : "") + t.title)}</li>`).join("")}</ul><p class="full hint">Xóa hẳn, không hoàn tác được. Việc khác đang “làm sau” các việc này sẽ được bỏ liên kết.</p><div class="acts2"><span class="sp"></span><button type="button" data-act="close">Đóng</button><button type="button" class="pri" data-act="delCancelGo">Xóa ${t.length} việc</button></div>`,
          )
        );
      }
      case "delCancelGo": {
        const t = xt.it,
          n = K(t.id).filter((t) => "Hủy" === t.status);
        return (delTasks(n), log(t.id, `Xóa ${n.length} việc đã hủy`), closeDlg(), toast(`Đã xóa ${n.length} việc`));
      }
      case "close":
        return closeDlg();
      case "del": {
        if (!Ct) return ((Ct = !0), void (a.textContent = "Bấm lần nữa để xóa hẳn"));
        const { k: t, it: n } = xt;
        return (
          closeDlg(),
          "docEdit" === t
            ? (delDoc(n), toast("Đã gỡ tài liệu"))
            : ("projects" === t
                ? ([
                    ["tasks", "projectId"],
                    ["contracts", "projectId"],
                    ["payments", "projectId"],
                    ["cash", "projectId"],
                    ["appts", "projectId"],
                    ["deadlines", "projectId"],
                    ["logs", "pid"],
                  ].forEach(([t, e]) => A[t].filter((t) => t[e] === n.id).forEach((n) => N.del(t, n.id))),
                  N.del("projects", n.id),
                  go("dash"))
                : "contracts" === t
                  ? (A.payments.filter((t) => t.contractId === n.id).forEach((t) => N.del("payments", t.id)),
                    N.del("contracts", n.id),
                    log(n.projectId, "Xóa hợp đồng " + n.no),
                    go(`p/${n.projectId}/hop-dong`))
                  : (N.del(t, n.id),
                    "tasks" === t &&
                      A.tasks
                        .filter((t) => (t.deps || []).includes(n.id))
                        .forEach((t) => N.put("tasks", { ...t, deps: t.deps.filter((t) => t !== n.id) })),
                    log(
                      n.projectId,
                      "Xóa " +
                        ({
                          tasks: "công việc " + n.title,
                          payments: "Tạm ứng" === n.kind ? "tạm ứng" : "đợt " + n.no,
                          cash: "phiếu " + n.docNo,
                          appts: "lịch hẹn " + n.title,
                          deadlines: "hạn " + c(n.date) + ": " + n.title,
                        }[t] || ""),
                    )),
              toast("Đã xóa"))
        );
      }
      case "toggle": {
        const t = A.tasks.find((t) => t.id === a.dataset.id),
          n = "Hoàn thành" !== t.status;
        return B(
          "tasks",
          {
            ...t,
            status: n ? "Hoàn thành" : "Đang làm",
            progress: n ? 100 : 100 === t.progress ? 90 : t.progress,
            doneDate: n ? i() : "",
            manual: !0,
            stageMark: "",
            updated: m(),
          },
          `“${t.title}”: ${n ? "đánh dấu hoàn thành" : "mở lại"}`,
        );
      }
      case "mv": {
        const t = A.tasks.find((t) => t.id === a.dataset.id);
        return moveTask(t, k[f(k.indexOf(t.status || "Chưa làm") + +a.dataset.d, 0, 3)]);
      }
      case "cal":
        return ((Z += +a.dataset.d), Z < 0 && ((Z = 11), J--), Z > 11 && ((Z = 0), J++), render());
      case "calNow":
        return ((J = new Date().getFullYear()), (Z = new Date().getMonth()), render());
      case "rowAdd": {
        const t = a.closest(".rows");
        return void a.before(t.querySelector("template").content.cloneNode(!0));
      }
      case "rowDel":
        return a.closest(".rw").remove();
      case "linkDel":
        return (xt.links.splice(+a.dataset.i, 1), refreshLinks());
      case "linkAdd": {
        const n = t("#lnUrl").value.trim();
        return /^https?:\/\//i.test(n)
          ? (xt.links.push({ name: t("#lnName").value.trim() || "Tài liệu", url: n, at: m() }),
            refreshLinks())
          : toast("Link phải bắt đầu bằng https://");
      }
      case "linkPaste": {
        const n = await pasteLink();
        return void (n && ((t("#lnUrl").value = n), t("#lnName").focus()));
      }
      case "linkDrive": {
        const t = await pickDrive();
        return void (t.length && (xt.links.push(...t), refreshLinks()));
      }
      case "docPaste": {
        const n = await pasteLink();
        return void (n && (t("#f_url").value = n));
      }
      case "docDrive": {
        const n = await pickDrive();
        if (n.length) {
          const e = t("#f_target").value;
          (closeDlg(), attachLinks(e, n), toast(`Đã thêm ${n.length} tài liệu`));
        }
        return;
      }
      case "import":
        return t("#fileIn").click();
      case "importGo": {
        const t = xt.R;
        N.putMany(t.ops);
        return (
          new Set(
            t.ops.map((t) => t.it.projectId || ("projects" === t.c ? t.it.id : "")).filter(Boolean),
          ).forEach((n) =>
            log(n, `Nhập từ Excel: ${t.ops.filter((t) => (t.it.projectId || t.it.id) === n).length} mục`),
          ),
          closeDlg(),
          toast(`Đã nhập ${t.ops.length} mục`)
        );
      }
      case "export":
        return exportXlsx(!1);
      case "exportBlank":
        return exportXlsx(!0);
      case "logout":
        return N.logout();
      case "upload":
        return toast(`Đã đưa ${N.uploadLocal()} mục lên tài khoản`);
      case "install":
        return void (dt && (dt.prompt(), (dt = null)));
    }
  }),
    document.addEventListener("input", (t) =>
      "pq" === t.target.id
        ? renderSide()
        : "fq" === t.target.id
          ? ((W.q = t.target.value), render())
          : void (
              xt &&
              "payments" === xt.k &&
              t.target.closest("#fm") &&
              (["recover", "retention", "net"].includes(t.target.name) && (xt.touched[t.target.name] = !0),
              payCalc())
            ),
    ),
    document.addEventListener("change", (t) => {
      ("fw" === t.target.id &&
        ("p" === Y.v && tt.includes(Y.sub)
          ? go(`p/${Y.pid}/${Y.sub}${t.target.value ? "/" + encodeURIComponent(t.target.value) : ""}`)
          : ((W.who = t.target.value), render())),
        "fileIn" === t.target.id && t.target.files[0] && (doImport(t.target.files[0]), (t.target.value = "")),
        xt && "payments" === xt.k && "kind" === t.target.name && payCalc());
    }),
    document.addEventListener("focusout", (t) => {
      t.target.hasAttribute &&
        t.target.hasAttribute("data-money") &&
        t.target.value &&
        (t.target.value = h(p(t.target.value)));
    }),
    t("#ov").addEventListener("mousedown", (t) => {
      "ov" === t.target.id && closeDlg();
    }),
    document.addEventListener("keydown", (n) => {
      "Escape" !== n.key || t("#ov").hidden || closeDlg();
    }),
    t("#menuBtn").addEventListener("click", () => t("#side").classList.toggle("open")),
    t("#backBtn").addEventListener("click", () => {
      nt > 0 && ((et = !0), history.back());
    }),
    document.addEventListener("dragstart", (t) => {
      const n = t.target.closest && t.target.closest(".tk");
      n && (t.dataTransfer.setData("text/plain", n.dataset.task), (t.dataTransfer.effectAllowed = "move"));
    }),
    document.addEventListener("dragover", (t) => {
      const e = t.target.closest && t.target.closest(".col");
      e &&
        (t.preventDefault(),
        n(".col.over").forEach((t) => t !== e && t.classList.remove("over")),
        e.classList.add("over"));
    }),
    document.addEventListener("drop", (t) => {
      const n = t.target.closest && t.target.closest(".col");
      n &&
        (t.preventDefault(),
        n.classList.remove("over"),
        moveTask(
          A.tasks.find((n) => n.id === t.dataTransfer.getData("text/plain")),
          n.dataset.st,
        ));
    }),
    (t("#gLogin").onclick = () => {
      ((t("#err").textContent = ""), N.loginGoogle().catch(showErr));
    }),
    (t("#loginForm").onsubmit = (n) => {
      (n.preventDefault(),
        (t("#err").textContent = ""),
        N.loginEmail(t("#lEmail").value.trim(), t("#lPass").value).catch(showErr));
    }),
    (t("#lSignup").onclick = () => {
      ((t("#err").textContent = ""),
        N.signupEmail(t("#lEmail").value.trim(), t("#lPass").value).catch(showErr));
    }),
    (t("#lReset").onclick = () => {
      const n = t("#lEmail").value.trim();
      if (!n) return (t("#err").textContent = "Nhập email trước.");
      N.resetPass(n)
        .then(() => (t("#err").textContent = "Đã gửi email đặt lại mật khẩu."))
        .catch(showErr);
    }),
    (t("#lLocal").onclick = () => N.useLocal()));
  let _t = !1;
  function handleShare() {
    if (_t) return;
    const t = new URLSearchParams(location.search),
      n = [t.get("share_url"), t.get("share_text"), t.get("share_title")].filter(Boolean).join(" ");
    if (!n) return;
    const e = (n.match(/https?:\/\/\S+/) || [])[0],
      a = () =>
        A.projects.length || "cloud" !== N.mode || H
          ? ((_t = !0),
            history.replaceState(null, "", location.pathname + location.hash),
            e
              ? A.projects.length
                ? void formDoc(Y.pid || A.projects[0].id, {
                    url: e,
                    name: t.get("share_title") || "",
                    share: 1,
                  })
                : toast("Hãy tạo dự án trước khi lưu tài liệu")
              : toast("Nội dung chia sẻ không có link"))
          : setTimeout(a, 500);
    a();
  }
  (t("#fm").addEventListener("change", (n) => {
    if (xt && "doc" === xt.k && "projectId" === n.target.name) {
      const e = t("#f_name").value,
        a = t("#f_url").value;
      formDoc(n.target.value, { name: e, url: a, share: 1 });
    }
  }),
    parseHash(),
    syncWho(),
    N.start(),
    "serviceWorker" in navigator &&
      "https:" === location.protocol &&
      navigator.serviceWorker
        .register("sw.js")
        .then((t) =>
          t.addEventListener("updatefound", () => {
            const n = t.installing;
            n &&
              n.addEventListener("statechange", () => {
                "installed" === n.state &&
                  navigator.serviceWorker.controller &&
                  toast("Đã có bản mới – đóng và mở lại app để cập nhật", 6e3);
              });
          }),
        )
        .catch(() => {}));
  // ===== [QLDA v9] Bảng hạn tổng quan =====
  // Gộp 3 nguồn hạn, chỉ để XEM tổng quan (không phải lịch hẹn):
  //  1. Sổ hạn của trợ lý: một tài liệu deadlines/so-han { rows:[{date,pcode,title,type,source,status}], updated }.
  //     Trợ lý ghi đè cả tài liệu mỗi lần đồng bộ; app không sửa tài liệu này.
  //  2. Hạn anh nhập tay trong app: deadlines/<id> { projectId, date, title, type, source, status, note }.
  //  3. Hạn có sẵn trong app: bảo lãnh (hết hạn và mốc đề nghị gia hạn trước 30 ngày), hết thời gian hợp đồng,
  //     hạn công việc chưa xong (chỉ khi tick "Gồm hạn công việc").
  // Chỉ dùng khai báo function (không const ở cấp ngoài) vì app có thể vẽ màn hình trước khi chạy tới đoạn này.
  function hanTypes() {
    return [
      ["bao-lanh", "Bảo lãnh"],
      ["bao-hiem", "Bảo hiểm"],
      ["thanh-toan", "Thanh toán"],
      ["moc-tien-do", "Mốc tiến độ"],
      ["bao-cao", "Báo cáo"],
      ["tham-dinh", "Thẩm định"],
      ["nghiem-thu", "Nghiệm thu"],
      ["hop-dong", "Hợp đồng"],
      ["khac", "Khác"],
      ["viec", "Hạn công việc"],
    ];
  }
  // Nhận cả mã (bao-lanh) lẫn chữ (Bảo lãnh); không nhận ra thì xếp vào Khác
  function hanType(t) {
    const k = b(t),
      f = hanTypes().find(([a, n]) => b(a) === k || b(n) === k);
    return f ? f[0] : "khac";
  }
  function hanLabel(t) {
    return (hanTypes().find(([a]) => a === t) || [, "Khác"])[1];
  }
  function hanDone(t) {
    const k = b(t);
    return ["xong", "daxong", "hoanthanh", "dahoanthanh", "huy", "dahuy", "dahoantra", "boqua"].some((n) => k.startsWith(n));
  }
  function hanFilt() {
    return hanFilt.s || (hanFilt.s = { p: "", ty: "", done: !1, task: !1 });
  }
  function hanSoHan() {
    return (A.deadlines || []).find((t) => "so-han" === t.id);
  }
  // Mã hoặc tên dự án trong sổ hạn → dự án trong app
  function hanProj(t) {
    const n = b(t);
    if (!n) return null;
    return A.projects.find((t) => b(t.code) === n) || A.projects.find((t) => b(t.name) === n) || null;
  }
  function hanIso(t) {
    const n = String(t || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(n)) return n;
    const e = n.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
    return e ? e[3] + "-" + a(e[2]) + "-" + a(e[1]) : "";
  }
  // Tất cả các dòng hạn. pid rỗng = mọi dự án. o.task: gồm hạn công việc.
  function hanRows(pid, o = {}) {
    const n = [],
      okP = (t) => !pid || t === pid,
      open = (t) => {
        const n = t && G(t);
        return !n || "Đóng" !== n.status;
      },
      sh = hanSoHan();
    ((sh && sh.rows) || []).forEach((t, e) => {
      const a = hanIso(t.date),
        s = hanProj(t.pcode);
      a &&
        okP(s ? s.id : "") &&
        n.push({
          date: a,
          pid: s ? s.id : "",
          pname: s ? s.name : t.pcode || "",
          title: t.title || "",
          type: hanType(t.type),
          source: t.source || "",
          status: t.status || "",
          done: hanDone(t.status),
          src: "so-han",
          ref: "so-han:" + e,
        });
    });
    (A.deadlines || [])
      .filter((t) => "so-han" !== t.id && t.date && okP(t.projectId))
      .forEach((t) =>
        n.push({
          date: t.date,
          pid: t.projectId || "",
          pname: V(t.projectId),
          title: t.title || "",
          type: hanType(t.type),
          source: t.source || "",
          status: t.status || "",
          note: t.note || "",
          done: hanDone(t.status),
          src: "tay",
          ref: "tay:" + t.id,
        }),
      );
    // Hạn có sẵn trong app; bỏ dòng trùng ngày + dự án + loại với sổ hạn hoặc hạn nhập tay
    const seen = new Set(n.map((t) => t.pid + "|" + t.date + "|" + t.type)),
      add = (t) => seen.has(t.pid + "|" + t.date + "|" + t.type) || n.push(t);
    (A.contracts || [])
      .filter((t) => okP(t.projectId) && open(t.projectId))
      .forEach((t) => {
        const e = "HĐ " + (t.no || t.pkg || t.name || "");
        ((t.guarantees || []).forEach((s) => {
          if (!s.expiry || "Đã hoàn trả" === s.status) return;
          const i = { pid: t.projectId, pname: V(t.projectId), type: "bao-lanh", source: "App: hợp đồng", status: s.status || "", done: !1, src: "app", ref: "contract:" + t.id };
          (add({ ...i, date: s.expiry, title: `${s.type || "Bảo lãnh"} hết hạn (${e})` }),
            add({ ...i, date: d(s.expiry, -30), title: `Đề nghị gia hạn ${(s.type || "bảo lãnh").toLowerCase()} (${e}), 30 ngày trước khi hết hạn` }));
        }),
          t.end &&
            add({ date: t.end, pid: t.projectId, pname: V(t.projectId), type: "hop-dong", title: `Hết thời gian thực hiện ${e}${t.name && t.no ? " – " + t.name : ""}`, source: "App: hợp đồng", status: "", done: !1, src: "app", ref: "contract:" + t.id }));
      });
    o.task &&
      A.tasks
        .filter((t) => t.due && okP(t.projectId) && open(t.projectId) && !["Hoàn thành", "Hủy"].includes(t.status))
        .forEach((t) =>
          add({ date: t.due, pid: t.projectId, pname: V(t.projectId), type: "viec", title: ((t.code ? t.code + " " : "") + (t.title || "")).trim(), source: "App: công việc", status: t.status || "Chưa làm", done: !1, src: "app", ref: "task:" + t.id }),
        );
    return n.sort((t, n) => t.date.localeCompare(n.date) || t.pname.localeCompare(n.pname));
  }
  // Mức gấp: 3 quá hạn, 2 còn ≤7 ngày, 1 còn ≤14 ngày, 0 còn xa, -1 đã xong
  function hanLevel(t) {
    if (t.done) return -1;
    const n = l(i(), t.date);
    return n < 0 ? 3 : n <= 7 ? 2 : n <= 14 ? 1 : 0;
  }
  function hanLeft(t) {
    if (t.done) return at("Xong", "t-grn");
    const n = l(i(), t.date),
      e = n < 0 ? "Quá hạn " + -n + " ngày" : 0 === n ? "Hôm nay" : "Còn " + n + " ngày";
    return at(e, n <= 7 ? "t-red" : n <= 14 ? "t-yel" : "t-gry");
  }
  function hanSrc(t) {
    return "so-han" === t.src ? "Sổ hạn trợ lý" : "tay" === t.src ? "Nhập tay" : "App";
  }
  function hanUpdated() {
    const t = hanSoHan();
    if (!t) return '<p class="hint">Chưa có sổ hạn từ trợ lý. Trợ lý đẩy sổ hạn lên thì các hạn bảo lãnh, bảo hiểm, thanh toán, thẩm định… sẽ hiện ở đây. Anh vẫn thêm hạn tay được bằng nút “+ Thêm hạn”.</p>';
    const n = String(t.updated || ""),
      e = n.slice(0, 10),
      a = e ? l(e, i()) : null;
    return `<p class="hint">Sổ hạn của trợ lý: ${(t.rows || []).length} dòng, cập nhật ${n ? e.split("-").reverse().join("/") + n.slice(10) : "(không rõ lúc nào)"}${null != a && a > 3 ? ` <b class="w">· đã ${a} ngày chưa cập nhật</b>` : ""}. Muốn sửa dòng nào trong sổ hạn thì nhắn trợ lý.</p>`;
  }
  function vHan(p) {
    const f = hanFilt(),
      pid = p ? p.id : f.p,
      all = hanRows(pid, { task: f.task }),
      opn = all.filter((t) => !t.done),
      cnt = (t) => opn.filter((n) => hanLevel(n) === t).length,
      rows = all.filter((t) => (f.done || !t.done) && (!f.ty || t.type === f.ty)),
      sel = (t, n, a) => `<select id="${t}" style="width:auto">${a.map(([t, a]) => `<option value="${e(t)}" ${t === n ? "selected" : ""}>${e(a)}</option>`).join("")}</select>`,
      chk = (t, n, a) => `<label class="chk" style="margin:0"><input type="checkbox" id="${t}" ${n ? "checked" : ""}> ${a}</label>`,
      tr = (t) => {
        const n = hanLevel(t);
        return `<tr data-han="${e(t.ref)}" style="cursor:pointer${n >= 2 ? ";box-shadow:inset 4px 0 0 var(--ac2)" : 1 === n ? ";box-shadow:inset 4px 0 0 var(--wa)" : ""}"><td><b class="${n >= 2 ? "r" : 1 === n ? "w" : t.done ? "mu" : ""}">${c(t.date)}</b><div class="lb">${ut(t.date)}</div></td><td>${hanLeft(t)}</td>${p ? "" : `<td>${e(t.pname || "—")}</td>`}<td>${e(t.title)}${t.note ? `<div class="lb">${e(t.note)}</div>` : ""}${t.status && !t.done && "app" !== t.src ? `<div class="lb">${e(t.status)}</div>` : ""}</td><td>${e(hanLabel(t.type))}</td><td><span class="lb">${e(hanSrc(t))}${t.source && "app" !== t.src ? " · " + e(t.source) : ""}</span></td></tr>`;
      };
    return `<div class="ph"><h1>Bảng hạn${p ? `<div class="lb" style="font-weight:400;font-size:13px">${e(p.name)}</div>` : ""}</h1><div class="acts"><button class="pri" data-act="newHan">+ Thêm hạn</button></div></div>
  <div class="kpi"><div><b class="${cnt(3) ? "r" : ""}">${cnt(3)}</b><span>Đã quá hạn</span></div><div><b class="${cnt(2) ? "r" : ""}">${cnt(2)}</b><span>Còn ≤ 7 ngày</span></div><div><b class="${cnt(1) ? "w" : ""}">${cnt(1)}</b><span>Còn 8–14 ngày</span></div><div><b>${opn.length}</b><span>Hạn chưa xong</span></div></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">${p ? "" : sel("hp", f.p, [["", "Tất cả dự án"], ...A.projects.map((t) => [t.id, t.name])])}${sel("hty", f.ty, [["", "Mọi loại hạn"], ...hanTypes()])}${chk("hdone", f.done, "Hiện cả hạn đã xong")}${chk("htask", f.task, "Gồm hạn công việc")}</div>
  ${hanUpdated()}
  <div class="card">${rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Ngày hạn</th><th>Còn</th>${p ? "" : "<th>Dự án</th>"}<th>Việc</th><th>Loại</th><th>Nguồn</th></tr></thead><tbody>${rows.map(tr).join("")}</tbody></table></div>` : '<p class="empty">Không có hạn nào khớp bộ lọc.</p>'}</div>
  <p class="hint">Đỏ: đã quá hạn hoặc còn ≤ 7 ngày. Vàng: còn 8–14 ngày. Bảo lãnh trong hợp đồng tự có thêm mốc đề nghị gia hạn 30 ngày trước khi hết hạn. Bấm vào một dòng để xem hoặc sửa.</p>`;
  }
  // Thẻ nhỏ ở trang tổng quan: hạn đã quá và trong 14 ngày tới (không gồm hạn công việc, vì đã có ở Cảnh báo)
  function hanCard(pid) {
    const t = hanRows(pid || "").filter((t) => hanLevel(t) >= 1),
      n = pid ? `p/${pid}/han` : "han";
    return `<div class="card"><h2>Hạn trong 14 ngày tới <span class="tag ${t.some((t) => hanLevel(t) >= 2) ? "t-red" : t.length ? "t-yel" : "t-grn"}">${t.length}</span><span class="sp"></span><button class="sm" data-go="${n}">Bảng hạn</button></h2>${
      t.length
        ? `<ul class="alert">${t
            .slice(0, 8)
            .map((t) => `<li data-han="${e(t.ref)}"><span class="${hanLevel(t) >= 2 ? "r" : "w"}">${hanLevel(t) >= 2 ? "■" : "▲"}</span> <b>${c(t.date)}</b> ${e(t.title)}${pid ? "" : `<span class="lb"> · ${e(t.pname || "—")}</span>`} ${hanLeft(t)}</li>`)
            .join("")}</ul>${t.length > 8 ? `<p class="hint">và ${t.length - 8} hạn khác trong Bảng hạn</p>` : ""}`
        : '<p class="empty">Không có hạn nào trong 14 ngày tới.</p>'
    }</div>`;
  }
  function formHan(t) {
    const n = !(A.deadlines || []).some((n) => n.id === t.id);
    ((xt = { k: "deadlines", it: t }),
      openDlg(
        `<h2>${n ? "Thêm hạn" : "Sửa hạn"}</h2>
  ${fld("projectId", "Dự án", t.projectId || "", { t: "select", opts: [["", "Chung (không thuộc dự án)"], ...A.projects.map((t) => [t.id, t.name])] })}${fld("date", "Ngày hạn", t.date, { t: "date", req: 1 })}
  ${fld("title", "Việc cần làm trước hạn", t.title, { req: 1, wide: 1, ph: "Bảo hiểm công trình hết hạn, nộp hồ sơ thẩm định…" })}
  ${fld("type", "Loại", hanType(t.type), { t: "select", opts: hanTypes().filter(([t]) => "viec" !== t) })}${fld("status", "Trạng thái", hanDone(t.status) ? "Xong" : "Chưa xong", { t: "select", opts: ["Chưa xong", "Xong"] })}
  ${fld("source", "Nguồn (văn bản, trang)", t.source, { wide: 1 })}
  ${fld("note", "Ghi chú", t.note, { t: "textarea", wide: 1, rows: 2 })}
  <p class="full hint" style="margin:0">Hạn nhập ở đây chỉ nằm trong app. Hạn trong sổ hạn của trợ lý thì nhắn trợ lý sửa.</p>${jt(!n)}`,
      ));
  }
  function hanOpen(t) {
    const [n, a] = [t.slice(0, t.indexOf(":")), t.slice(t.indexOf(":") + 1)];
    if ("tay" === n) {
      const t = (A.deadlines || []).find((t) => t.id === a);
      return void (t && formHan(t));
    }
    if ("task" === n) {
      const t = A.tasks.find((t) => t.id === a);
      return void (t && formTask(t));
    }
    if ("contract" === n) {
      const t = q(a);
      return void (t && go(`p/${t.projectId}/hop-dong/${t.id}`));
    }
    if ("so-han" === n) {
      const t = hanRows("").find((t) => t.ref === "so-han:" + a);
      if (!t) return;
      ((xt = null),
        openDlg(
          `<h2>Hạn trong sổ hạn của trợ lý</h2><div class="full" style="display:grid;gap:6px">
  <div><span class="lb">Ngày hạn</span><br><b>${c(t.date)}</b> (${ut(t.date)}) ${hanLeft(t)}</div>
  <div><span class="lb">Dự án</span><br>${e(t.pname || "—")}</div>
  <div><span class="lb">Việc</span><br>${e(t.title)}</div>
  <div><span class="lb">Loại</span><br>${e(hanLabel(t.type))}</div>
  ${t.source ? `<div><span class="lb">Nguồn</span><br>${e(t.source)}</div>` : ""}${t.status ? `<div><span class="lb">Trạng thái</span><br>${e(t.status)}</div>` : ""}
  <p class="hint" style="margin:0">Dòng này trợ lý chép từ sổ hạn (TRANG-THAI.md). Muốn sửa, đánh dấu xong hay xóa thì nhắn trợ lý, ví dụ “hạn bảo hiểm HKT-001 xong rồi”. Lần đồng bộ sau app sẽ cập nhật.</p></div>
  <div class="acts2"><span class="sp"></span><button type="button" data-act="close">Đóng</button></div>`,
        ));
    }
  }
  // Cho hỏi đáp: hạn chưa xong, đã quá hoặc trong 30 ngày tới; bỏ bảo lãnh/hợp đồng đã có ở phần hợp đồng
  function hanChatLines(pid) {
    const t = i(),
      n = d(t, 30);
    return hanRows(pid || "")
      .filter((e) => !e.done && "app" !== e.src && e.date <= n)
      .map((e) => {
        const a = l(t, e.date);
        return `- ${c(e.date)} | ${hanLabel(e.type)} | ${String(e.title).slice(0, 160)}${pid ? "" : " | " + (e.pname || "chung")}${e.source ? " | nguồn: " + String(e.source).slice(0, 80) : ""} | ${a < 0 ? "ĐÃ QUÁ HẠN " + -a + " ngày" : "còn " + a + " ngày"}`;
      });
  }

  // ===== [QLDA v8] Hỏi đáp dữ liệu dự án bằng Gemini (Firebase AI Logic) – CHỈ ĐỌC =====
  // Gửi kèm câu hỏi một bản tóm tắt dữ liệu dự án đang chọn (việc, hạn, căn cứ pháp lý, hợp đồng,
  // bảo lãnh, thanh toán, thu chi, lịch hẹn, tên + link tài liệu). Không ghi gì vào dữ liệu.
  const AI_SDK = "13.4.0", // phiên bản Firebase JS SDK (bản module) dùng riêng cho hỏi đáp
    AI_CFG = y.ai || {},
    AI_MODELS = AI_CFG.models || ["gemini-3.5-flash-lite", "gemini-3.8-flash"],
    AI_CTX_MAX = AI_CFG.maxContext || 60000, // số ký tự dữ liệu tối đa gửi kèm mỗi câu hỏi
    AI_HIST = 6; // số lượt hỏi đáp trước đó gửi kèm để hỏi nối tiếp
  const chatSt = { scope: "", hist: [], busy: !1, sdk: null, models: {}, via: "", money: !1 };
  const chatCut = (t, n) => {
      const s = String(t ?? "")
        .replace(/\s+/g, " ")
        .trim();
      return s.length > n ? s.slice(0, n) + "…" : s;
    },
    chatD = (t) => (t ? c(t) : ""),
    chatMoney = (t) => h(t) + " đồng", // h() giữ nguyên từng đồng, có dấu chấm ngăn cách
    chatOpen = (t) => !["Hoàn thành", "Hủy"].includes(t.status);
  const AI_SYS = `Bạn là trợ lý hỏi đáp của Ban QLDA chủ đầu tư, trả lời trong app QLDA bằng tiếng Việt.
Nguyên tắc:
1. Chỉ dựa vào khối DỮ LIỆU APP gửi kèm câu hỏi. Không có trong dữ liệu thì nói rõ "Trong app chưa có thông tin này", không đoán.
2. Bạn CHỈ ĐỌC. Không sửa, thêm, xóa được dữ liệu. Người dùng nhờ sửa thì nói họ tự sửa trong app (chỉ chỗ sửa nếu biết).
3. Bạn không đọc được nội dung file trên Google Drive, OneDrive. Chỉ biết tên và link tài liệu đã gắn trong app. Cần nội dung file thì nói nhờ trợ lý Claude đọc.
4. Về luật: chỉ nhắc lại cột "Căn cứ pháp lý", "Thời hạn theo luật" ghi trong app, nói rõ đó là ghi chú trong app. Không khẳng định văn bản còn hiệu lực hay có văn bản mới thay thế; việc đó cần kiểm lại với văn bản gốc hoặc nhờ trợ lý Claude tra.
5. Số tiền ghi nguyên từng đồng như trong dữ liệu (ví dụ 1.234.567.890 đồng), không làm tròn thành tỷ, triệu. Tự cộng trừ thì ghi rõ phép tính.
6. Ngày ghi dạng dd/mm/yyyy. Nhắc mã việc (ví dụ 5.04) khi nói về một việc.
7. Trả lời ngắn, đi thẳng vào ý, dùng gạch đầu dòng khi liệt kê. Không dùng bảng.
8. Mặc định app KHÔNG gửi số liệu tiền (giá trị, thanh toán, thu chi, bảo lãnh), tên nhà thầu, ngân hàng, số hợp đồng, số bảo lãnh. Chỗ ghi [đã ẩn] hoặc [số tiền] là phần app giấu đi. Khi dữ liệu ghi "KHÔNG KÈM SỐ LIỆU TIỀN" mà câu hỏi cần các thông tin đó thì nói rõ: lần này chưa gửi số liệu tiền, tick ô "Gửi cả số liệu tiền" rồi hỏi lại. Tuyệt đối không đoán số tiền, tên nhà thầu, số hợp đồng.`;

  // --- Chọn phần dữ liệu liên quan câu hỏi (so khớp không dấu, theo cặp âm tiết) ---
  const CHAT_STOP = new Set(
    "cac nhung viec nao la gi bao nhieu cua cho va co khong duoc da chua dang trong du an the toi anh em chi hoi con mot nay do voi den tu theo sao ra roi thi lam can phai".split(" "),
  );
  function chatWords(t) {
    const n = String(t || "")
        .split(/[\s,.;:!?()"'/\\-]+/)
        .map(b)
        .filter(Boolean),
      e = [];
    for (let a = 0; a < n.length; a++) {
      n[a].length >= 3 && !CHAT_STOP.has(n[a]) && e.push([n[a], 1]);
      a + 1 < n.length && !(CHAT_STOP.has(n[a]) && CHAT_STOP.has(n[a + 1])) && e.push([n[a] + n[a + 1], 2]);
    }
    return e;
  }
  const chatScore = (t, n) => {
    if (!n.length) return 0;
    const e = b(t);
    return n.reduce((t, [n, a]) => t + (e.includes(n) ? a : 0), 0);
  };
  const chatTaskText = (t) =>
    [t.code, t.title, t.phase, t.assignee, t.status, t.agency, t.docs, t.legalBasis, t.legalDeadline, t.notes].join(" ");

  function chatTaskLine(t, n) {
    const e = (n) => (A.tasks.find((t) => t.id === n) || {}).code || "",
      a = [
        t.code || "(chưa có mã)",
        chatCut(t.title, 140),
        t.status || "Chưa làm",
        t.phase ? "hạng mục: " + t.phase : "",
        stageOf(t) ? "giai đoạn: " + stageOf(t) : "",
        t.assignee ? "người làm: " + t.assignee : "",
        t.start ? "bắt đầu " + chatD(t.start) : "",
        t.due ? "hạn " + chatD(t.due) : "",
        t.doneDate ? "xong " + chatD(t.doneDate) : "",
        chatOpen(t) && +t.progress ? "tiến độ " + +t.progress + "%" : "",
        X(t) ? "QUÁ HẠN " + U(t) + " ngày" : "",
      ].filter(Boolean);
    let s = "- " + a.join(" | ");
    const o = (t.deps || []).map(e).filter(Boolean);
    return (
      o.length && (s += " | làm sau: " + o.join(", ")),
      n &&
        ([
          ["Áp dụng", t.appliesTo, 40],
          ["Thời hạn theo luật", t.legalDeadline, 200],
          ["Cơ quan", t.agency, 200],
          ["Hồ sơ cần có", t.docs, 700],
          ["Căn cứ pháp lý", t.legalBasis, 500],
          ["Ghi chú", t.notes, 400],
        ].forEach(([t, n, e]) => n && (s += "\n    " + t + ": " + chatCut(n, e))),
        (t.links || []).forEach((t) => (s += "\n    Tài liệu: " + chatCut(t.name || "", 80) + " – " + t.url))),
      s
    );
  }

  function chatContractLines(t, money) {
    const n = cstat(t);
    if (!money) {
      // Không kèm tiền: chỉ tên gói, thời gian, bảo lãnh (loại, hạn), các đợt thanh toán (trạng thái, ngày)
      const e = [
        `- Hợp đồng gói ${t.pkg ? t.pkg + " – " : ""}${chatCut(t.name, 120)}${t.signDate ? " | ký " + chatD(t.signDate) : ""}${t.start ? " | từ " + chatD(t.start) : ""}${t.end ? " đến " + chatD(t.end) : ""}${n.over ? " | khối lượng duyệt VƯỢT giá trị HĐ" : ""} | số đợt chưa chi ${n.pending}`,
      ];
      return (
        (t.guarantees || []).forEach((t) => {
          const n = t.expiry ? l(i(), t.expiry) : null;
          e.push(
            `    Bảo lãnh: ${t.type || ""}${t.issue ? " | phát hành " + chatD(t.issue) : ""}${t.expiry ? " | hết hạn " + chatD(t.expiry) + (null != n && "Đã hoàn trả" !== t.status ? (n < 0 ? " (ĐÃ QUÁ HẠN " + -n + " ngày)" : " (còn " + n + " ngày)") : "") : ""} | ${t.status || ""}`,
          );
        }),
        A.payments
          .filter((n) => n.contractId === t.id)
          .sort((t, n) => (+t.no || 0) - (+n.no || 0))
          .forEach((t) =>
            e.push(
              `    Thanh toán: ${"Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + (t.no || "")} | ${t.status || ""}${t.reqDate ? " | đề nghị " + chatD(t.reqDate) : ""}${t.paidDate ? " | chi ngày " + chatD(t.paidDate) : ""}`,
            ),
          ),
        e
      );
    }
    const e = [
        `- HĐ ${t.no || "(chưa có số)"}${t.pkg ? " | gói " + t.pkg : ""} | ${chatCut(t.name, 120)}${t.contractor ? " | nhà thầu: " + t.contractor : ""}`,
        `    Giá trị HĐ ${chatMoney(t.value)}${+t.estimate ? " | giá gói thầu " + chatMoney(t.estimate) : ""}${t.signDate ? " | ký " + chatD(t.signDate) : ""}${t.start ? " | từ " + chatD(t.start) : ""}${t.end ? " đến " + chatD(t.end) : ""}`,
        `    Tỷ lệ: tạm ứng ${+t.advPct || 0}%, thu hồi mỗi đợt ${+t.recPct || +t.advPct || 0}%, giữ lại bảo hành ${+t.retPct || 0}%`,
        `    Đã tạm ứng (đã chi) ${chatMoney(n.advPaid)} | đã thu hồi ${chatMoney(n.recovered)} | tạm ứng chưa thu hồi ${chatMoney(n.advOut)}`,
        `    Khối lượng được duyệt ${chatMoney(n.done)} | đã giữ lại bảo hành ${chatMoney(n.retained)} | đã chi trả ${chatMoney(n.paid)} | giá trị HĐ còn lại (giá trị HĐ trừ khối lượng được duyệt) ${chatMoney(n.remain)}${n.over ? " | VƯỢT GIÁ TRỊ HĐ" : ""} | số đợt chưa chi ${n.pending}`,
      ];
    (t.guarantees || []).forEach((t) => {
      const n = t.expiry ? l(i(), t.expiry) : null;
      e.push(
        `    Bảo lãnh: ${t.type || ""} số ${t.no || ""}${t.bank ? " – " + t.bank : ""} | ${chatMoney(t.value)}${t.issue ? " | phát hành " + chatD(t.issue) : ""}${t.expiry ? " | hết hạn " + chatD(t.expiry) + (null != n && "Đã hoàn trả" !== t.status ? (n < 0 ? " (ĐÃ QUÁ HẠN " + -n + " ngày)" : " (còn " + n + " ngày)") : "") : ""} | ${t.status || ""}`,
      );
    });
    return (
      A.payments
        .filter((n) => n.contractId === t.id)
        .sort((t, n) => (+t.no || 0) - (+n.no || 0))
        .forEach((t) =>
          e.push(
            `    Thanh toán: ${"Tạm ứng" === t.kind ? "Tạm ứng" : "Đợt " + (t.no || "")} (${t.kind || ""}) | ${t.status || ""}${t.reqDate ? " | đề nghị " + chatD(t.reqDate) : ""}${t.docNo ? " | hồ sơ " + t.docNo : ""} | đề nghị ${chatMoney(t.amount)} | duyệt ${chatMoney(t.approved)} | thu hồi TƯ ${chatMoney(t.recover)} | giữ BH ${chatMoney(t.retention)} | thực trả ${chatMoney(t.net)}${t.paidDate ? " | chi ngày " + chatD(t.paidDate) : ""}${t.note ? " | " + chatCut(t.note, 120) : ""}`,
          ),
        ),
      (t.links || []).forEach((t) => e.push("    Tài liệu: " + chatCut(t.name || "", 80) + " – " + t.url)),
      e
    );
  }

  // Ghép các phần theo thứ tự ưu tiên, dừng khi chạm trần ký tự
  function chatPack(t, n) {
    let e = "";
    for (const [title, lines] of t) {
      if (!lines.length) continue;
      const head = "\n## " + title + "\n";
      if (e.length + head.length > n) break;
      e += head;
      let o = 0;
      for (const ln of lines) {
        if (e.length + ln.length + 1 > n) {
          e += `(… còn ${lines.length - o} dòng không gửi vì dữ liệu dài)\n`;
          break;
        }
        ((e += ln + "\n"), o++);
      }
    }
    return e;
  }

  function chatProjCtx(t, n, e, money) {
    const a = chatWords(n),
      s = K(t.id),
      o = pfin(t),
      r = actual(t),
      c = planAt(t, i()),
      hd = [
        `Dự án: ${t.name} | mã ${t.code || ""} | ${t.status || ""}${t.fund ? " | loại vốn: " + t.fund : ""}`,
        t.owner ? "Chủ đầu tư: " + t.owner : "",
        t.location ? "Địa điểm: " + t.location : "",
        t.start || t.end ? `Thời gian: ${chatD(t.start) || "?"} đến ${chatD(t.end) || "?"}` : "",
        +t.curPhase ? "Giai đoạn hiện tại: hạng mục " + phaseName(t.id, +t.curPhase) : "",
        t.desc ? "Ghi chú dự án: " + chatCut(t.desc, 300) : "",
        (t.members || []).length
          ? "Thành viên: " + t.members.map((t) => t.name + (t.role ? " (" + t.role + ")" : "")).join("; ")
          : "",
        null != r ? `Tiến độ thực tế ${Math.round(r)}%` + (null != c ? `, kế hoạch đến hôm nay ${Math.round(c)}%` : "") : "",
        money &&
          `Tổng mức đầu tư ${chatMoney(o.budget)} | tổng giá trị hợp đồng ${chatMoney(o.cvalue)} | đã trả nhà thầu ${chatMoney(o.paid)} | phiếu thu ${chatMoney(o.thu)} | phiếu chi ${chatMoney(o.chiK)} | tổng đã chi (trả nhà thầu + phiếu chi) ${chatMoney(o.chi)}${o.over ? " | VƯỢT TỔNG MỨC ĐẦU TƯ" : ""}`,
      ].filter(Boolean),
      u = (t) => chatScore(chatTaskText(t), a),
      p = s.map((t) => [t, u(t)]).sort((t, n) => cmpCode(t[0].code, n[0].code)),
      g = new Set(
        p
          .filter(([, t]) => t > 0)
          .sort((t, n) => n[1] - t[1])
          .slice(0, 25)
          .map(([t]) => t.id),
      ),
      m = (t) => g.has(t.id) || X(t) || (chatOpen(t) && t.due && l(i(), t.due) <= 14),
      f = p.filter(([t]) => chatOpen(t)).map(([t]) => chatTaskLine(t, m(t))),
      $ = p.filter(([t]) => "Hoàn thành" === t.status).map(([t]) => chatTaskLine(t, g.has(t.id))),
      w = p.filter(([t]) => "Hủy" === t.status && g.has(t.id)).map(([t]) => chatTaskLine(t, !0)),
      k = s.filter((t) => "Hủy" === t.status).length,
      T = A.contracts
        .filter((n) => n.projectId === t.id)
        .sort((t, n) => chatScore([n.no, n.name, n.contractor, n.pkg].join(" "), a) - chatScore([t.no, t.name, t.contractor, t.pkg].join(" "), a))
        .flatMap((t) => chatContractLines(t, money)),
      x = A.cash.filter((n) => n.projectId === t.id).sort((t, n) => String(n.date || "").localeCompare(String(t.date || ""))),
      C = (t) => (A.contracts.find((n) => n.id === t) || {}).no || "",
      D = (t) =>
        `- ${chatD(t.date)} | ${t.kind || ""} | phiếu ${t.docNo || ""} | ${chatMoney(t.amount)} | ${t.category || ""}${t.desc ? " | " + chatCut(t.desc, 120) : ""}${t.contractId ? " | HĐ " + C(t.contractId) : ""}${t.note ? " | " + chatCut(t.note, 80) : ""}${(t.links || []).map((t) => " | tài liệu: " + chatCut(t.name || "", 60) + " – " + t.url).join("")}`,
      j = x.length <= 60 ? x : [...x.filter((t) => chatScore([t.docNo, t.desc, t.category, t.note].join(" "), a) > 0), ...x.slice(0, 30)],
      I = [...new Set(j)].map(D),
      E = {};
    x.forEach((t) => {
      const n = (t.kind || "") + " – " + (t.category || "Khác");
      E[n] = (E[n] || 0) + (+t.amount || 0);
    });
    const L = Object.entries(E).map(([t, n]) => `- Tổng ${t}: ${chatMoney(n)}`),
      S = i(),
      M = d(S, 30),
      H = d(S, -7),
      N2 = ht(t.id)
        .filter((t) => (t.date >= H && t.date <= M) || chatScore([t.title, t.note, t.location, t.inviter].join(" "), a) > 0)
        .sort((t, n) => String(t.date).localeCompare(String(n.date)))
        .map(
          (t) =>
            `- ${chatD(t.date)}${t.time ? " " + t.time : ""} | ${chatCut(t.title, 120)}${t.location ? " | tại " + t.location : ""}${t.inviter ? " | chủ trì: " + t.inviter : ""}${t.done ? " | đã xong" : ""}${t.note ? " | " + chatCut(t.note, 150) : ""}`,
        ),
      P2 = (t.links || []).map((t) => "- " + chatCut(t.name || "", 80) + " – " + t.url),
      B2 = (A.logs || [])
        .filter((n) => n.pid === t.id)
        .sort((t, n) => String(n.at).localeCompare(String(t.at)))
        .slice(0, 12)
        .map((t) => `- ${t.at} ${t.by || ""}: ${chatCut(t.text, 140)}`);
    return chatPack(
      [
        ["Thông tin dự án", hd],
        [`Việc chưa xong (${f.length})`, f],
        ["Hợp đồng, bảo lãnh, thanh toán", T],
        ["Sổ hạn (đã quá hạn và 30 ngày tới, chưa xong)", hanChatLines(t.id)],
        ["Lịch hẹn (7 ngày qua đến 30 ngày tới)", N2],
        ["Tài liệu gắn với dự án", P2],
        [`Thu chi (${x.length} phiếu)`, money ? [...L, ...I] : x.length ? ["(không gửi chi tiết thu chi vì không kèm số liệu tiền)"] : []],
        [`Việc đã hoàn thành (${$.length})`, $],
        [`Việc đã hủy (${k}, chỉ gửi việc liên quan câu hỏi)`, w],
        ["Hoạt động gần đây", B2],
      ],
      e,
    );
  }

  function chatAllCtx(t, n, money) {
    const e = chatWords(t),
      a = A.projects.filter((t) => "Đóng" !== t.status),
      s = [],
      o = [];
    return (
      a.forEach((t) => {
        const n = K(t.id),
          a = pfin(t),
          c = n.filter(X),
          r = A.contracts
            .filter((n) => n.projectId === t.id)
            .flatMap((t) =>
              (t.guarantees || [])
                .filter((t) => "Đã hoàn trả" !== t.status && t.expiry && l(i(), t.expiry) <= 30)
                .map((n) =>
                  money
                    ? `${n.type || "Bảo lãnh"} số ${n.no || ""} (HĐ ${t.no || ""}) hết hạn ${chatD(n.expiry)}`
                    : `${n.type || "Bảo lãnh"} (gói ${t.pkg || chatCut(t.name, 60)}) hết hạn ${chatD(n.expiry)}`,
                ),
            );
        (s.push(
          `- ${t.name} (mã ${t.code || ""}, ${t.status || ""}): ${n.filter(chatOpen).length} việc chưa xong, ${c.length} việc quá hạn${c.length ? " [" + c.map((t) => (t.code || "") + " " + chatCut(t.title, 60) + " – hạn " + chatD(t.due)).join("; ") + "]" : ""}${money ? `; tổng mức đầu tư ${chatMoney(a.budget)}, giá trị HĐ ${chatMoney(a.cvalue)}, tổng đã chi ${chatMoney(a.chi)}` : ""}${r.length ? "; bảo lãnh sắp/đã hết hạn: " + r.join("; ") : ""}`,
        ),
          n
            .map((t) => [t, chatScore(chatTaskText(t), e)])
            .filter(([, t]) => t > 0)
            .forEach(([n, e]) => o.push([e, "[" + t.name + "] " + chatTaskLine(n, !0).slice(2)])));
      }),
      chatPack(
        [
          [`Các dự án đang theo dõi (${a.length})`, s],
          ["Sổ hạn các dự án (đã quá hạn và 30 ngày tới, chưa xong)", hanChatLines("")],
          [
            "Việc liên quan câu hỏi",
            o
              .sort((t, n) => n[0] - t[0])
              .slice(0, 30)
              .map(([, t]) => "- " + t),
          ],
          [
            "Lịch hẹn 30 ngày tới",
            ht("")
              .filter((t) => t.date >= i() && t.date <= d(i(), 30))
              .sort((t, n) => String(t.date).localeCompare(String(n.date)))
              .map((t) => `- ${chatD(t.date)}${t.time ? " " + t.time : ""} | ${chatCut(t.title, 120)}${t.projectId ? " | " + V(t.projectId) : ""}`),
          ],
        ],
        n,
      )
    );
  }

  // Giấu tên nhà thầu, ngân hàng, số HĐ, số bảo lãnh, số hồ sơ thanh toán và các con số tiền trong chữ tự do
  // Tên nhà thầu viết tắt: bỏ "Công ty Cổ phần/TNHH…", rồi bỏ các chữ chỉ ngành nghề ở đầu, để che cả "Vinaconex 25", "Tín An"
  function chatNameParts(nm) {
    const core = String(nm || "")
        .replace(/^\s*(?:tổng\s+)?(?:công\s*ty|cty|ctcp|ct\.?\s*cp)\.?\s*(?:cổ\s*phần|tnhh(?:\s*(?:một|1)\s*thành\s*viên|\s*mtv)?|cp|liên\s*doanh)?\s*/i, "")
        .trim(),
      gen = /^(?:tư\s*vấn|xây\s*dựng|xây\s*lắp|đầu\s*tư|thương\s*mại|dịch\s*vụ|phát\s*triển|kỹ\s*thuật|công\s*nghệ|thiết\s*kế|kiến\s*trúc|cơ\s*điện|môi\s*trường|sản\s*xuất|công\s*trình|tổng\s*hợp|và|&|,|-)\s*/i;
    let br = core;
    for (let k = 0; k < 12 && gen.test(br); k++) br = br.replace(gen, "");
    br = br.trim();
    if (br.length < 3 || !/[a-zà-ỹđ]/i.test(br)) return [];
    return core === br ? [core] : [core, br];
  }
  function chatRedact(t) {
    const n = [];
    A.contracts.forEach((t) => {
      (n.push(t.contractor, t.no, ...chatNameParts(t.contractor)), (t.guarantees || []).forEach((t) => n.push(t.bank, t.no)));
    });
    A.payments.forEach((t) => n.push(t.docNo));
    let e = String(t || "");
    return (
      [...new Set(n.map((t) => String(t || "").trim()).filter((t) => t.length >= 3))]
        .sort((t, n) => n.length - t.length)
        .forEach((t) => {
          e = e.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "[đã ẩn]");
        }),
      e
        .replace(/\d+(?:[.,]\d+)?\s*(?:tỷ|tỉ|triệu|trđ|tr\.?đ|nghìn|ngàn)(?:\s*(?:đồng|đ|vnđ|vnd))?/gi, "[số tiền]")
        .replace(/\d{1,3}(?:[.,]\d{3}){2,}(?:\s*(?:đồng|vnđ|vnd|đ))?/gi, "[số tiền]")
        .replace(/\d{4,}\s*(?:đồng|vnđ|vnd)/gi, "[số tiền]")
    );
  }
  function chatContext(t, n, money) {
    const e = n && G(n),
      a =
        `Hôm nay: ${c(i())} (${ut(i())}).\n` +
        (money ? "Lần hỏi này CÓ KÈM số liệu tiền.\n" : "Lần hỏi này KHÔNG KÈM SỐ LIỆU TIỀN (không có số tiền, tên nhà thầu, ngân hàng, số hợp đồng, số bảo lãnh).\n") +
        (e ? chatProjCtx(e, t, AI_CTX_MAX, money) : chatAllCtx(t, AI_CTX_MAX, money)),
      s = "DỮ LIỆU APP (chỉ đọc, cập nhật lúc hỏi):\n" + a + "\nHẾT DỮ LIỆU APP.";
    return money ? s : chatRedact(s);
  }

  // --- Gọi Gemini ---
  const chatApi = {
    // Tải Firebase JS SDK bản module từ gstatic (app đang dùng bản compat cho Firestore, hai bản chạy song song)
    load: async () => {
      const t = "https://www.gstatic.com/firebasejs/" + AI_SDK + "/",
        [n, e] = await Promise.all([import(t + "firebase-app.js"), import(t + "firebase-ai.js")]),
        a = n.getApps().find((t) => "qlda-ai" === t.name) || n.initializeApp(y.firebase, "qlda-ai");
      if (AI_CFG.appCheckKey) {
        const n = await import(t + "firebase-app-check.js");
        (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && (self.FIREBASE_APPCHECK_DEBUG_TOKEN = !0),
          n.initializeAppCheck(a, {
            provider:
              "v3" === AI_CFG.appCheckProvider
                ? new n.ReCaptchaV3Provider(AI_CFG.appCheckKey)
                : new n.ReCaptchaEnterpriseProvider(AI_CFG.appCheckKey),
            isTokenAutoRefreshEnabled: !0,
          }));
      }
      return { ai: e.getAI(a, { backend: new e.GoogleAIBackend() }), mod: e };
    },
  };
  async function chatModel(t) {
    if (!chatSt.sdk) chatSt.sdk = await chatApi.load();
    return (
      chatSt.models[t] ||
      (chatSt.models[t] = chatSt.sdk.mod.getGenerativeModel(chatSt.sdk.ai, {
        model: t,
        systemInstruction: AI_SYS,
        generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
      }))
    );
  }
  function chatErrKind(t) {
    const n = String((t && (t.code || "")) + " " + ((t && t.message) || t));
    return /app.?check|appCheck|recaptcha/i.test(n)
      ? "appcheck"
      : /api-not-enabled|SERVICE_DISABLED|has not been used|not been enabled|firebasevertexai|PERMISSION_DENIED/i.test(n)
        ? "off"
        : /429|quota|RESOURCE_EXHAUSTED|rate/i.test(n)
          ? "quota"
          : /404|not.?found|is not supported|unsupported model/i.test(n)
            ? "model"
            : /Failed to fetch|import|dynamically imported|NetworkError|Load failed/i.test(n)
              ? "net"
              : "other";
  }
  const CHAT_ERR = {
    appcheck: "Gemini từ chối vì App Check chưa khớp. Kiểm tra khóa reCAPTCHA trong config.js và trang App Check (HUONG-DAN mục 3).",
    off: "Chưa bật Firebase AI Logic cho dự án qlda-4b186 (HUONG-DAN mục 2).",
    quota: "Đã hết lượt hỏi miễn phí trong lúc này. Chờ một lát rồi hỏi lại.",
    model: "Model Gemini đang cài không còn dùng được. Sửa danh sách models trong config.js.",
    net: "Không tải được Gemini. Kiểm tra mạng rồi thử lại.",
    other: "Gemini báo lỗi",
  };
  // Đường dự phòng: dùng mã Gemini đã lưu ở mục Tài khoản (nút 🎤), khi Firebase AI Logic chưa bật
  async function chatViaKey(t, n, e) {
    let a;
    for (const s of AI_MODELS) {
      a = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${s}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": t },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: AI_SYS }] },
          contents: n,
          generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
        }),
      });
      if (a.ok) {
        const t = await a.json(),
          n = ((((t.candidates || [])[0] || {}).content || {}).parts || []).map((t) => t.text || "").join("");
        return (e(n), n);
      }
      if (404 !== a.status && 429 !== a.status) break;
    }
    throw new Error("HTTP " + a.status);
  }
  async function chatAsk(t, n, prev, money) {
    // Không kèm tiền: giấu luôn số tiền trong các lượt hỏi đáp cũ gửi lại
    const h2 = (t) => (money ? t : chatRedact(t)),
      e = chatContext(t, chatSt.scope, money),
      a = [
        ...prev.slice(-2 * AI_HIST).map((t) => ({ role: t.r, parts: [{ text: h2(t.x) }] })),
        { role: "user", parts: [{ text: e + "\n\nCÂU HỎI: " + h2(t) }] },
      ];
    let s = null;
    for (const t of AI_MODELS)
      try {
        const e = await chatModel(t),
          r = await e.generateContentStream({ contents: a });
        let o = "";
        for await (const t of r.stream) {
          try {
            o += t.text();
          } catch (t) {}
          n(o);
        }
        return ((chatSt.via = "Gemini " + t + " qua Firebase"), o);
      } catch (t) {
        if (((s = t), !["quota", "model"].includes(chatErrKind(t)))) break;
      }
    const o = bt("geminiKey");
    if (o && ["off", "appcheck", "net", "model"].includes(chatErrKind(s)))
      try {
        const t = await chatViaKey(o, a, n);
        return ((chatSt.via = "Gemini qua mã riêng ở mục Tài khoản"), t);
      } catch (t) {}
    throw s;
  }

  // --- Giao diện ---
  function chatMd(t, n) {
    return esc(t)
      .replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>")
      .replace(/^\s*[*-]\s+/gm, "• ")
      .replace(/^#{1,4}\s*(.+)$/gm, "<b>$1</b>")
      .replace(/https?:\/\/[^\s<)\]]+/g, (t) => {
        const e = t.replace(/&amp;/g, "&").replace(/[.,;]+$/, ""),
          a = t.slice(esc(e).length);
        return n.has(e) ? `<a href="${esc(e)}" target="_blank" rel="noopener">${esc(e)}</a>${a}` : t;
      });
  }
  const chatUrls = () =>
    new Set(
      [A.projects, A.tasks, A.contracts, A.payments, A.cash, A.appts || []]
        .flat()
        .flatMap((t) => t.links || [])
        .map((t) => t.url)
        .filter(Boolean),
    );
  function chatScopeOpts() {
    return [["", "Tất cả dự án"], ...A.projects.map((t) => [t.id, t.name])]
      .map(([t, n]) => `<option value="${esc(t)}" ${t === chatSt.scope ? "selected" : ""}>${esc(n)}</option>`)
      .join("");
  }
  const CHAT_SUG = [
    "Việc nào đang quá hạn?",
    "Bảo lãnh nào sắp hết hạn?",
    "Đợt thanh toán nào đang chờ chi?",
    "Việc tiếp theo cần làm là gì, hồ sơ cần những gì?",
  ];
  function chatRender() {
    const n = t("#chList");
    if (!n) return;
    const e = chatUrls();
    n.innerHTML = chatSt.hist.length
      ? chatSt.hist
          .map(
            (t) =>
              `<div class="chM ${"user" === t.r ? "u" : "a"}${t.err ? " err" : ""}">${"user" === t.r ? esc(t.q || t.x) + (t.m ? '<div style="font-size:11px;opacity:.85;margin-top:2px">kèm số liệu tiền</div>' : "") : chatMd(t.x, e)}${t.via ? `<div class="lb" style="margin-top:4px">${esc(t.via)}</div>` : ""}</div>`,
          )
          .join("")
      : `<p class="mu" style="margin:0">Hỏi về dữ liệu trong app: việc, hạn, căn cứ pháp lý, hợp đồng, bảo lãnh, thanh toán, thu chi, lịch hẹn, tài liệu đã gắn.</p><div class="chS">${CHAT_SUG.map((t) => `<button type="button" class="sm" data-chat="sug">${esc(t)}</button>`).join("")}</div><p class="lb" style="margin:0">Câu hỏi gửi kèm dữ liệu của phạm vi đang chọn tới Gemini của Google. Mặc định không gửi số tiền, tên nhà thầu, số hợp đồng, số bảo lãnh; cần thì tick ô "Gửi cả số liệu tiền".</p>`;
    n.scrollTop = n.scrollHeight;
  }
  function chatShow(n) {
    let e = t("#chatPane");
    if (!e) {
      const n = document.createElement("style");
      ((n.textContent = `#fabChat{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom));width:52px;height:52px;border-radius:50%;background:var(--pn);color:var(--ac2);border:1px solid var(--ln);font-size:22px;padding:0;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:40}#ov:not([hidden])~#fabChat{display:none}#main::after{height:140px}
#chatPane{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));width:min(460px,calc(100vw - 24px));height:min(680px,calc(100dvh - 90px));background:var(--pn);border:1px solid var(--ln);border-radius:12px;box-shadow:0 10px 34px rgba(0,0,0,.35);display:flex;flex-direction:column;z-index:45}#chatPane[hidden]{display:none}
.chH{display:flex;gap:6px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--ln)}.chH select{min-height:34px;font-size:14px;padding:4px 8px;flex:1}
.chL{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px}.chS{display:flex;flex-wrap:wrap;gap:6px}.chS button{white-space:normal;text-align:left;line-height:1.3;padding:5px 9px}
.chM{max-width:92%;padding:8px 11px;border-radius:10px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.5}.chM.u{align-self:flex-end;background:var(--ac);color:#fff}.chM.a{align-self:flex-start;background:var(--sf);border:1px solid var(--ln)}.chM.a.err{border-color:var(--ac2);color:var(--ac2)}
.chF{display:flex;gap:6px;padding:8px;border-top:1px solid var(--ln);align-items:flex-end}.chF textarea{min-height:44px;max-height:140px}.chN{padding:0 10px 8px;font-size:11px;color:var(--mu)}.chT{display:flex;gap:8px;align-items:center;padding:0 10px 6px;font-size:13px}.chT input{width:18px;height:18px;min-height:0;flex:none}
@media(max-width:640px){#chatPane{inset:0;width:auto;height:auto;border-radius:0;padding-top:env(safe-area-inset-top)}}`),
        document.head.appendChild(n),
        (e = document.createElement("div")),
        (e.id = "chatPane"),
        (e.hidden = !0),
        e.setAttribute("role", "dialog"),
        e.setAttribute("aria-label", "Hỏi đáp dữ liệu dự án"),
        (e.innerHTML = `<div class="chH"><b style="white-space:nowrap">Hỏi đáp</b><select id="chScope" aria-label="Phạm vi dữ liệu"></select><button type="button" class="ghost sm" data-chat="clear" title="Xóa hội thoại">Xóa</button><button type="button" class="ghost sm" data-chat="close" aria-label="Đóng">✕</button></div><div class="chL" id="chList" aria-live="polite"></div><div class="chF"><textarea id="chIn" rows="2" placeholder="Hỏi về việc, hạn, hợp đồng, bảo lãnh, thanh toán…" aria-label="Câu hỏi"></textarea><button type="button" class="pri" data-chat="send">Gửi</button></div><label class="chT"><input type="checkbox" id="chMoney"> Gửi cả số liệu tiền (giá trị, thanh toán, bảo lãnh, nhà thầu) cho câu này</label><div class="chN">Chỉ đọc dữ liệu trong app, không sửa được. Không đọc được nội dung file trên Drive. Căn cứ pháp lý là ghi chú trong app, cần kiểm lại văn bản gốc.</div>`),
        document.body.appendChild(e),
        e.addEventListener("click", chatClick),
        t("#chIn").addEventListener("keydown", (t) => {
          "Enter" !== t.key || t.shiftKey || t.isComposing || !matchMedia("(pointer:fine)").matches || (t.preventDefault(), chatSend());
        }),
        t("#chScope").addEventListener("change", (n) => {
          ((chatSt.scope = n.target.value), (chatSt.hist = []), chatRender());
        }));
    }
    if (((e.hidden = !n), t("#fabChat") && (t("#fabChat").hidden = !!n), n)) {
      const n = "p" === Y.v && G(Y.pid) ? Y.pid : chatSt.scope && G(chatSt.scope) ? chatSt.scope : "";
      (n !== chatSt.scope && ((chatSt.scope = n), (chatSt.hist = [])),
        (t("#chScope").innerHTML = chatScopeOpts()),
        chatRender(),
        matchMedia("(pointer:fine)").matches && t("#chIn").focus());
    }
  }
  async function chatSend(n) {
    const e = t("#chIn"),
      a = String(n ?? e.value).trim();
    if (!a || chatSt.busy) return;
    if (!navigator.onLine) return void toast("Đang mất mạng – chưa hỏi được");
    const mo = t("#chMoney"),
      money = !(!mo || !mo.checked);
    ((e.value = ""), (chatSt.busy = !0), mo && (mo.checked = !1)); // ô tick chỉ áp cho câu này
    const prev = chatSt.hist.filter((t) => !t.err), // lịch sử gửi lại cho Gemini: bỏ các lượt lỗi
      s = { r: "model", x: "Đang tìm trong dữ liệu…" };
    (chatSt.hist.push({ r: "user", x: a, m: money }, s), chatRender());
    const o = t("#chList").lastElementChild;
    try {
      ((s.x = await chatAsk(
        a,
        (t) => {
        o && t && (o.innerHTML = chatMd(t, chatUrls()));
        const n = document.querySelector("#chList");
        n && (n.scrollTop = n.scrollHeight);
        },
        prev,
        money,
      )),
        s.x || (s.x = "Gemini không trả lời được câu này. Anh thử hỏi cách khác."),
        (s.via = chatSt.via));
    } catch (t) {
      const n = chatErrKind(t);
      (chatSt.hist.splice(-2, 2), chatSt.hist.push({ r: "user", x: a, m: money, err: 1 }, { r: "model", x: CHAT_ERR[n] + ("other" === n ? ": " + chatCut(t && t.message, 200) : ""), err: 1 }));
    }
    ((chatSt.busy = !1), chatRender());
  }
  function chatClick(n) {
    const e = n.target.closest("[data-chat]");
    if (!e) return;
    const a = e.dataset.chat;
    "close" === a
      ? chatShow(!1)
      : "clear" === a
        ? ((chatSt.hist = []), chatRender())
        : "send" === a
          ? chatSend()
          : "sug" === a && chatSend(e.textContent);
  }
  if (!t("#fabChat")) {
    const Ct2 = document.createElement("button");
    ((Ct2.id = "fabChat"),
      (Ct2.type = "button"),
      (Ct2.title = "Hỏi đáp dữ liệu dự án"),
      Ct2.setAttribute("aria-label", "Hỏi đáp dữ liệu dự án"),
      (Ct2.textContent = "💬"),
      Ct2.addEventListener("click", () => chatShow(!0)),
      document.body.appendChild(Ct2));
  }
}
