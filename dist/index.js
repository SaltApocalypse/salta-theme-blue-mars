import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useEffect as n, useId as r, useLayoutEffect as i, useRef as a, useState as o } from "react";
import { Check as s, ChevronDown as c, ChevronRight as l, ChevronUp as u, Copy as d, LoaderCircle as f, Pencil as p, Radio as m, X as h } from "lucide-react";
// src/tokens.ts
var g = {
	background: "var(--bg)",
	panel: "var(--card)",
	border: "var(--line)",
	accent: "var(--accent)",
	muted: "var(--muted)",
	success: "var(--green)",
	warning: "var(--warning)",
	error: "var(--danger)",
	info: "var(--info)",
	progress: "var(--progress)",
	ice: "var(--ice)",
	fade: "var(--fade)",
	entrance: "var(--surface-in)"
}, _ = [
	"info",
	"progress",
	"success",
	"warning",
	"error"
], v = { theme: "_theme_1lc4p_1" };
// src/Theme.tsx
function y({ className: t, reduced: n, ...r }) {
	return /* @__PURE__ */ e("div", {
		...r,
		"data-blue-mars": "",
		"data-reduced": n,
		className: [v.theme, t].filter(Boolean).join(" ")
	});
}
var b = {
	primary: "_primary_1kv3x_45",
	danger: "_danger_1kv3x_46",
	secondary: "_secondary_1kv3x_58",
	success: "_success_1kv3x_63",
	outline: "_outline_1kv3x_89",
	ghost: "_ghost_1kv3x_94",
	spinner: "_spinner_1kv3x_121",
	rotate: "_rotate_1kv3x_172",
	tool: "_tool_1kv3x_129",
	tip: "_tip_1kv3x_140"
}, x = [
	"default",
	"primary",
	"secondary",
	"danger",
	"ghost",
	"outline",
	"success"
];
function S({ variant: n = "default", size: r, loading: i, block: a, confirming: o, className: s, disabled: c, children: l, type: u = "button", ...d }) {
	return /* @__PURE__ */ t("button", {
		...d,
		type: u,
		disabled: c || i,
		"aria-busy": i || d["aria-busy"],
		"data-size": r,
		"data-variant": n,
		"data-block": a || void 0,
		"data-confirming": o,
		className: [n === "default" ? void 0 : b[n], s].filter(Boolean).join(" ") || void 0,
		children: [i && /* @__PURE__ */ e(f, {
			className: b.spinner,
			size: 16,
			"aria-hidden": !0
		}), l]
	});
}
function C({ id: t, children: n }) {
	return /* @__PURE__ */ e("span", {
		role: "tooltip",
		id: t,
		className: b.tip,
		children: n
	});
}
function w({ label: n, tip: i = n, pressed: a, onClick: o, children: s, disabled: c }) {
	let l = r();
	return /* @__PURE__ */ t(S, {
		disabled: c,
		className: b.tool,
		"aria-label": n,
		"aria-pressed": a,
		"aria-describedby": l,
		onClick: o,
		children: [s, /* @__PURE__ */ e(C, {
			id: l,
			children: i
		})]
	});
}
var T = {
	row: "_row_8e7nz_33",
	inlineEdit: "_inlineEdit_8e7nz_35",
	drop: "_drop_8e7nz_41",
	popup: "_popup_8e7nz_59",
	tool: "_tool_8e7nz_168",
	copy: "_copy_8e7nz_179",
	progress: "_progress_8e7nz_184"
};
// src/Forms.tsx
function E(t) {
	return /* @__PURE__ */ e("input", { ...t });
}
function D(t) {
	return /* @__PURE__ */ e("select", { ...t });
}
function O({ children: n, ...r }) {
	return /* @__PURE__ */ t("label", {
		"data-file": "",
		"aria-disabled": r.disabled,
		children: [n, /* @__PURE__ */ e(E, {
			...r,
			type: "file"
		})]
	});
}
function ee({ label: e, children: n }) {
	return /* @__PURE__ */ t("div", {
		className: T.row,
		children: [e, n]
	});
}
function te({ label: r, items: i, value: l }) {
	let [u, d] = o(!1), f = a(null), p = a(null);
	return n(() => {
		if (!u) return;
		let e = (e) => {
			f.current?.contains(e.target) || d(!1);
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e);
		};
	}, [u]), /* @__PURE__ */ t("div", {
		className: T.drop,
		ref: f,
		onKeyDown: (e) => {
			if (e.key === "Escape" && u && (e.stopPropagation(), e.preventDefault(), d(!1), p.current?.focus()), e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault(), d(!0);
				let t = e.target;
				requestAnimationFrame(() => {
					let n = Array.from(f.current?.querySelectorAll("div>button:not(:disabled)") ?? []).filter((e) => e !== p.current), r = n.indexOf(t), i = e.key === "ArrowDown";
					n.length && n[r === -1 ? i ? 0 : n.length - 1 : (r + (i ? 1 : -1) + n.length) % n.length].focus();
				});
			}
		},
		children: [/* @__PURE__ */ t(S, {
			ref: p,
			"aria-label": r,
			"aria-expanded": u,
			onClick: () => d(!u),
			children: [l ?? r, /* @__PURE__ */ e(c, { size: 14 })]
		}), u && /* @__PURE__ */ e("div", {
			className: T.popup,
			children: i.map((n) => /* @__PURE__ */ t(S, {
				disabled: !n.action,
				"data-selected": n.selected,
				onClick: () => {
					d(!1), p.current?.focus(), n.action?.();
				},
				children: [n.label, n.selected && /* @__PURE__ */ e(s, { size: 14 })]
			}, n.label))
		})]
	});
}
function ne({ label: r, value: i, save: c, compact: l = !1, maxLength: u, resetKey: d }) {
	let [f, m] = o(), g = a(null);
	n(() => m(void 0), [i, d]);
	let _ = f ?? i, v = _ !== i;
	function y() {
		m(void 0), l && requestAnimationFrame(() => g.current?.focus({ preventScroll: !0 }));
	}
	function b() {
		_.trim() && (_.trim() !== i && c(_.trim()), y());
	}
	return l && f === void 0 ? /* @__PURE__ */ t("span", {
		className: T.inlineEdit,
		"data-compact": l || void 0,
		children: [/* @__PURE__ */ e("strong", {
			title: i,
			children: i
		}), /* @__PURE__ */ e(S, {
			ref: g,
			"aria-label": "Edit " + r.toLowerCase(),
			title: "Edit " + r.toLowerCase(),
			onClick: () => m(i),
			children: /* @__PURE__ */ e(p, {})
		})]
	}) : /* @__PURE__ */ t("span", {
		className: T.inlineEdit,
		"data-compact": l || void 0,
		children: [
			/* @__PURE__ */ e(E, {
				"aria-label": r,
				autoFocus: l,
				onFocus: l ? (e) => e.currentTarget.select() : void 0,
				maxLength: u,
				value: _,
				onChange: (e) => m(e.target.value),
				onKeyDown: (e) => {
					e.nativeEvent.isComposing || (e.key === "Enter" && b(), e.key === "Escape" && (l || v) && (e.stopPropagation(), e.preventDefault(), y()));
				}
			}),
			/* @__PURE__ */ e(S, {
				"aria-label": "Confirm " + r.toLowerCase(),
				disabled: !_.trim() || !v,
				onClick: b,
				children: /* @__PURE__ */ e(s, {})
			}),
			/* @__PURE__ */ e(S, {
				"aria-label": "Cancel " + r.toLowerCase(),
				disabled: !l && !v,
				onClick: y,
				children: /* @__PURE__ */ e(h, {})
			})
		]
	});
}
function re({ label: n, on: r, set: i, disabled: a = !1, labels: o = ["Off", "On"] }) {
	return /* @__PURE__ */ t("label", {
		className: T.row,
		children: [n, /* @__PURE__ */ t("span", { children: [o[Number(r)], /* @__PURE__ */ e(E, {
			type: "checkbox",
			"aria-label": n,
			checked: r,
			disabled: a,
			onChange: (e) => i(e.target.checked)
		})] })]
	});
}
function k({ label: n, value: r, min: i = 0, max: a = 100, step: o = 10, disabled: s, set: c }) {
	return /* @__PURE__ */ t("label", {
		className: T.row,
		children: [n, /* @__PURE__ */ t("span", { children: [/* @__PURE__ */ e(E, {
			type: "range",
			"aria-label": n,
			disabled: s,
			min: i,
			max: a,
			step: o,
			value: r,
			onChange: (e) => c(+e.target.value),
			style: { backgroundSize: (r - i) / Math.max(1, a - i) * 100 + "% 100%" }
		}), /* @__PURE__ */ e("output", { children: r })] })]
	});
}
function A({ value: r, label: i, copyLabel: a = "Copy" }) {
	let [c, l] = o(!1);
	return n(() => l(!1), [r]), /* @__PURE__ */ t("div", {
		className: T.copy,
		children: [/* @__PURE__ */ e(E, {
			"aria-label": i,
			readOnly: !0,
			value: r,
			onFocus: (e) => e.target.select()
		}), /* @__PURE__ */ e(S, {
			"aria-label": a,
			onClick: async (e) => {
				let t = e.currentTarget.previousElementSibling;
				t.select();
				try {
					await navigator.clipboard.writeText(r), l(!0);
				} catch {
					t.focus();
				}
			},
			children: e(c ? s : d, { size: 16 })
		})]
	});
}
var j = {
	window: "_window_1iu46_1",
	settingsWindow: "_settingsWindow_1iu46_43",
	wide: "_wide_1iu46_95",
	drawer: "_drawer_1iu46_125",
	notices: "_notices_1iu46_148",
	fold: "_fold_1iu46_177",
	feed: "_feed_1iu46_188",
	panel: "_panel_1iu46_212",
	rail: "_rail_1iu46_213",
	railHost: "_railHost_1iu46_227",
	bookmarks: "_bookmarks_1iu46_233",
	pages: "_pages_1iu46_330",
	railPage: "_railPage_1iu46_336",
	railIn: "_railIn_1iu46_381"
};
// src/Surfaces.tsx
function M({ title: n, children: r, close: o, wide: s = !1, clear: c = !1 }) {
	let l = a(null);
	return i(() => {
		let e = l.current;
		return e.showModal(), () => e.close();
	}, []), /* @__PURE__ */ t("dialog", {
		ref: l,
		"data-clear": c,
		"aria-label": n,
		className: s ? j.wide : "",
		onCancel: (e) => {
			e.preventDefault(), o?.();
		},
		children: [/* @__PURE__ */ t("header", { children: [/* @__PURE__ */ e("h2", { children: n }), o && /* @__PURE__ */ e(S, {
			"aria-label": "Close",
			onClick: o,
			children: /* @__PURE__ */ e(h, { size: 18 })
		})] }), r]
	});
}
var N = [];
function P(e) {
	let t = N.indexOf(e);
	t >= 0 && N.splice(t, 1), N.push(e), N.forEach((t, n) => {
		t.style.zIndex = String(n + 10), t.dataset.front = String(t === e);
	});
}
function F(e) {
	let t = N.find((t) => !t.inert && t.getAttribute("aria-label")?.startsWith(e));
	t && (t.focus(), P(t));
}
function I({ title: r, close: i, children: o, back: s = !1, wide: c = !1, closeLabel: l = "Close window" }) {
	let u = a(null), d = a([]), f = a(i);
	f.current = i;
	function p(e, t) {
		let n = u.current;
		n.style.left = Math.max(0, Math.min(e, innerWidth - n.offsetWidth)) + "px";
		let r = n.closest("[data-blue-mars]")?.querySelector("[data-window-boundary]")?.getBoundingClientRect().bottom ?? 0;
		n.style.top = Math.max(r, Math.min(t, innerHeight - n.offsetHeight)) + "px";
	}
	return n(() => {
		let e = u.current, t = document.activeElement;
		P(e), e.focus({ preventScroll: !0 });
		function n() {
			p(e.offsetLeft, e.offsetTop);
		}
		let r = (t) => {
			t.key !== "Escape" || t.defaultPrevented || N.at(-1) !== e || e.inert || document.querySelector("dialog[open]") || (t.preventDefault(), f.current());
		};
		return window.addEventListener("resize", n), window.addEventListener("keydown", r), () => {
			window.removeEventListener("resize", n), window.removeEventListener("keydown", r);
			let i = N.at(-1) === e;
			if (N.splice(N.indexOf(e), 1), i) {
				let e = N.at(-1);
				e && P(e), t?.isConnected && !t.closest("[inert]") && (!e || e.contains(t)) ? t.focus({ preventScroll: !0 }) : e?.focus({ preventScroll: !0 });
			}
		};
	}, []), /* @__PURE__ */ t("section", {
		className: j.window + " " + (c ? j.settingsWindow : ""),
		inert: s,
		ref: u,
		tabIndex: -1,
		role: "dialog",
		"aria-label": r,
		onFocusCapture: (e) => P(e.currentTarget),
		onPointerDownCapture: (e) => {
			P(e.currentTarget), e.target.closest("input,button,select,label") || e.currentTarget.focus({ preventScroll: !0 });
		},
		children: [/* @__PURE__ */ t("header", {
			onPointerDown: (e) => {
				if (e.button !== 0 || e.target.closest("button")) return;
				let t = u.current;
				d.current = [e.clientX - t.offsetLeft, e.clientY - t.offsetTop], e.currentTarget.setPointerCapture(e.pointerId);
			},
			onPointerMove: (e) => {
				e.currentTarget.hasPointerCapture(e.pointerId) && p(e.clientX - d.current[0], e.clientY - d.current[1]);
			},
			children: [/* @__PURE__ */ t("strong", { children: [/* @__PURE__ */ e(m, { size: 17 }), r] }), /* @__PURE__ */ e(S, {
				"aria-label": l,
				onClick: i,
				children: /* @__PURE__ */ e(h, { size: 17 })
			})]
		}), o]
	});
}
function L({ className: t, ...n }) {
	return /* @__PURE__ */ e("section", {
		...n,
		className: [j.panel, t].filter(Boolean).join(" ")
	});
}
function R({ title: n, close: r, closeLabel: i = "Close", children: a, footer: o, className: s }) {
	return /* @__PURE__ */ t("aside", {
		"aria-label": n,
		className: [j.drawer, s].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ t("header", { children: [/* @__PURE__ */ e("h2", { children: n }), /* @__PURE__ */ e(S, {
				"aria-label": i,
				onClick: r,
				children: /* @__PURE__ */ e(h, { size: 17 })
			})] }),
			/* @__PURE__ */ e("div", {
				"data-tip-scroll": "",
				children: a
			}),
			o
		]
	});
}
function z({ label: n, region: i, children: a, icon: s, id: c, className: l }) {
	let d = r(), [f, p] = o(!1);
	return /* @__PURE__ */ t("aside", {
		className: [j.notices, l].filter(Boolean).join(" "),
		"data-open": f,
		children: [/* @__PURE__ */ t(S, {
			"aria-expanded": f,
			"aria-controls": c ?? d,
			onClick: () => p(!f),
			children: [
				s,
				n,
				/* @__PURE__ */ e(u, { size: 15 })
			]
		}), /* @__PURE__ */ e("div", {
			className: j.fold,
			inert: !f,
			children: /* @__PURE__ */ e("div", {
				id: c ?? d,
				className: j.feed,
				role: "region",
				"aria-label": i,
				tabIndex: 0,
				children: a
			})
		})]
	});
}
function B({ label: n, tabs: i, active: a, onChange: o, heading: s, footer: c }) {
	let l = r(), u = (e) => l + "-tab-" + e, d = (e) => l + "-page-" + e;
	return /* @__PURE__ */ t("aside", {
		className: j.railHost,
		children: [/* @__PURE__ */ e("div", {
			className: j.bookmarks,
			role: "tablist",
			"aria-label": n,
			"aria-orientation": "vertical",
			children: i.map(({ id: n, label: r, icon: s }, c) => /* @__PURE__ */ t(S, {
				id: u(n),
				role: "tab",
				"aria-label": n,
				"aria-selected": a === n,
				"aria-controls": d(n),
				tabIndex: a === n ? 0 : -1,
				onClick: () => o(n),
				onKeyDown: (e) => {
					let t = {
						ArrowDown: c + 1,
						ArrowUp: c - 1,
						Home: 0,
						End: i.length - 1
					}[e.key];
					if (t === void 0) return;
					e.preventDefault();
					let n = i[(t + i.length) % i.length].id;
					o(n), document.getElementById(u(n))?.focus();
				},
				children: [s, /* @__PURE__ */ e("span", { children: r })]
			}, n))
		}), /* @__PURE__ */ t("div", {
			className: j.rail,
			"data-rail": "",
			children: [
				s,
				/* @__PURE__ */ e("div", {
					className: j.pages,
					children: i.map(({ id: t, content: n }) => /* @__PURE__ */ e("section", {
						role: "tabpanel",
						id: d(t),
						"aria-labelledby": u(t),
						className: j.railPage,
						tabIndex: 0,
						"aria-hidden": a !== t,
						inert: a !== t,
						children: n
					}, t))
				}),
				c
			]
		})]
	});
}
var V = {
	meter: "_meter_5pr82_1",
	logs: "_logs_5pr82_17",
	skills: "_skills_5pr82_40",
	skill: "_skill_5pr82_40",
	grid: "_grid_5pr82_87",
	loading: "_loading_5pr82_109",
	boot: "_boot_5pr82_189",
	toast: "_toast_5pr82_130",
	sectionLabel: "_sectionLabel_5pr82_136",
	choice: "_choice_5pr82_157",
	badge: "_badge_5pr82_167",
	facts: "_facts_5pr82_176"
};
// src/Data.tsx
function H({ children: t }) {
	return /* @__PURE__ */ e("h3", {
		className: V.sectionLabel,
		children: t
	});
}
function U(t) {
	return /* @__PURE__ */ e("progress", {
		...t,
		className: [T.progress, t.className].filter(Boolean).join(" ")
	});
}
function W() {
	return /* @__PURE__ */ e("div", {
		className: V.loading,
		"aria-hidden": !0,
		children: /* @__PURE__ */ e("i", {})
	});
}
function ie({ tone: t, children: n }) {
	return /* @__PURE__ */ e("span", {
		className: V.badge,
		"data-tone": t,
		children: n
	});
}
function G({ children: t }) {
	return /* @__PURE__ */ e("div", {
		role: "alert",
		children: t
	});
}
function K({ tone: t, children: n }) {
	return /* @__PURE__ */ e("b", {
		role: "status",
		className: V.toast,
		"data-tone": t,
		children: n
	});
}
function q({ className: t, ...n }) {
	return /* @__PURE__ */ e("dl", {
		...n,
		className: [V.facts, t].filter(Boolean).join(" ")
	});
}
function J({ summary: n, children: r, ...i }) {
	return /* @__PURE__ */ t("details", {
		...i,
		children: [/* @__PURE__ */ e("summary", { children: n }), r]
	});
}
function Y({ className: t, ...n }) {
	return /* @__PURE__ */ e(S, {
		...n,
		className: [V.choice, t].filter(Boolean).join(" ")
	});
}
function ae({ columns: t, rows: n, style: r, ...i }) {
	return /* @__PURE__ */ e("div", {
		...i,
		className: [V.grid, i.className].filter(Boolean).join(" "),
		style: {
			gridTemplateColumns: "repeat(" + t + ", minmax(0,1fr))",
			gridTemplateRows: "repeat(" + n + ", minmax(0,1fr))",
			...r
		}
	});
}
function oe({ children: t, src: n, ...r }) {
	let [i, a] = o();
	return !n || n === i ? t ?? null : /* @__PURE__ */ e("img", {
		alt: "",
		draggable: !1,
		loading: "lazy",
		referrerPolicy: "no-referrer",
		...r,
		src: n,
		onError: () => a(n)
	});
}
function se({ value: n, max: r, label: i, icon: a }) {
	return /* @__PURE__ */ e("span", {
		className: V.meter,
		role: "meter",
		"aria-label": i,
		"aria-valuemin": 0,
		"aria-valuemax": r,
		"aria-valuenow": n,
		children: Array.from({ length: r }, (r, i) => {
			let o = Math.min(1, Math.max(0, n - i));
			return /* @__PURE__ */ t("span", {
				"data-filled": o,
				"aria-hidden": !0,
				children: [/* @__PURE__ */ e(a, { size: 17 }), /* @__PURE__ */ e(a, {
					size: 17,
					fill: "currentColor",
					style: { clipPath: "inset(" + (1 - o) * 100 + "% 0 0)" }
				})]
			}, i);
		})
	});
}
function ce({ entries: n }) {
	return /* @__PURE__ */ e("div", {
		className: V.logs,
		children: n.map(({ id: n, stamp: r, text: i, tone: a = "progress" }) => /* @__PURE__ */ t("div", { children: [/* @__PURE__ */ e("small", { children: r }), /* @__PURE__ */ e("p", {
			"data-tone": a,
			children: i
		})] }, n))
	});
}
function X(e) {
	let t = e.querySelector("[role=\"tooltip\"]");
	if (!t) return;
	let n = e.closest("[data-tip-scroll]")?.getBoundingClientRect(), r = e.getBoundingClientRect(), i = (n?.bottom ?? innerHeight) - r.bottom;
	e.toggleAttribute("data-above", i < t.offsetHeight + 8 && r.top - (n?.top ?? 0) > i);
}
function le({ children: t }) {
	return /* @__PURE__ */ e("div", {
		className: V.skills,
		children: t
	});
}
function ue({ label: n, children: i, ...a }) {
	let o = r();
	return /* @__PURE__ */ t("span", {
		...a,
		className: V.skill,
		tabIndex: 0,
		"aria-describedby": o,
		onPointerEnter: (e) => X(e.currentTarget),
		onFocus: (e) => X(e.currentTarget),
		children: [n, /* @__PURE__ */ e(C, {
			id: o,
			children: i
		})]
	});
}
var Z = {
	grid: "_grid_1m7hx_1",
	shortcut: "_shortcut_1m7hx_5",
	cell: "_cell_1m7hx_45",
	summary: "_summary_1m7hx_71",
	row: "_row_1m7hx_82",
	card: "_card_1m7hx_82",
	status: "_status_1m7hx_108",
	timeline: "_timeline_1m7hx_141"
};
// src/Collections.tsx
function de({ layout: n, cols: r, rows: i, items: s, onMove: c, onOpen: l, allowed: u = () => !0, className: d }) {
	let f = a(null), p = a(void 0), [m, h] = o(), g = (e) => {
		let t = f.current.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) * r / t.width), a = Math.floor((e.clientY - t.top) * i / t.height);
		return n < 0 || n >= r || a < 0 || a >= i ? -1 : a * r + n;
	}, _ = (e) => ({
		gridColumn: e % r + 1,
		gridRow: Math.floor(e / r) + 1
	});
	return /* @__PURE__ */ t("div", {
		className: [Z.grid, d].filter(Boolean).join(" "),
		style: {
			gridTemplateColumns: "repeat(" + r + ",minmax(0,1fr))",
			gridTemplateRows: "repeat(" + i + ",minmax(0,1fr))"
		},
		ref: f,
		"data-dragging": !!m,
		children: [m && Array.from({ length: r * i }, (t, n) => u(n) && /* @__PURE__ */ e("div", {
			className: Z.cell,
			style: _(n),
			"data-target": m.target === n
		}, n)), s.map(({ id: e, icon: r, label: i }) => {
			let a = m?.id === e;
			return /* @__PURE__ */ t(S, {
				"data-id": e,
				"data-slot": n[e],
				className: Z.shortcut,
				style: {
					..._(n[e]),
					transform: a ? "translate(" + m.dx + "px," + m.dy + "px)" : void 0,
					zIndex: a ? 2 : 1
				},
				onPointerDown: (e) => {
					e.button === 0 && (p.current = {
						x: e.clientX,
						y: e.clientY,
						moved: !1
					}, e.currentTarget.setPointerCapture(e.pointerId));
				},
				onPointerMove: (t) => {
					if (!t.currentTarget.hasPointerCapture(t.pointerId) || !p.current) return;
					let n = t.clientX - p.current.x, r = t.clientY - p.current.y;
					!p.current.moved && Math.hypot(n, r) < 6 || (p.current.moved = !0, h({
						id: e,
						target: g(t),
						dx: n,
						dy: r
					}));
				},
				onPointerCancel: () => {
					p.current = void 0, h(void 0);
				},
				onPointerUp: (t) => {
					if (!p.current?.moved) return;
					h(void 0);
					let r = g(t);
					r < 0 || !u(r) || Object.values(n).includes(r) || c({
						...n,
						[e]: r
					});
				},
				onClick: (t) => {
					t.detail && p.current?.moved || l(e);
				},
				children: [r, i]
			}, e);
		})]
	});
}
function et({ label: t, tone: n, children: r }) {
	return /* @__PURE__ */ e("span", {
		role: "img",
		"aria-label": t,
		title: t,
		className: Z.status,
		"data-state": n,
		children: r
	});
}
function tt({ image: n, title: r, description: i, extra: a, expanded: o, onToggle: s, children: c }) {
	return /* @__PURE__ */ t("div", {
		className: Z.row,
		children: [/* @__PURE__ */ t("div", {
			className: Z.summary,
			children: [/* @__PURE__ */ t(S, {
				className: Z.card,
				"aria-expanded": o,
				onClick: s,
				children: [
					n,
					/* @__PURE__ */ t("span", { children: [/* @__PURE__ */ e("b", { children: r }), /* @__PURE__ */ e("small", { children: i })] }),
					/* @__PURE__ */ e(l, { size: 18 })
				]
			}), a]
		}), o && c]
	});
}
function nt({ start: n, end: r, value: i, segments: a }) {
	return /* @__PURE__ */ t("header", {
		className: Z.timeline,
		children: [
			n,
			/* @__PURE__ */ e("div", { children: a.map(({ title: t, color: n }, r) => /* @__PURE__ */ e("span", {
				title: t,
				style: { background: n ?? (r < i ? "var(--progress)" : "#233945") }
			}, r)) }),
			r
		]
	});
}
var Q = {
	tileCard: "_tileCard_1896o_1",
	guide: "_guide_1896o_31",
	actionRow: "_actionRow_1896o_75",
	bar: "_bar_1896o_104"
};
// src/Layout.tsx
function rt({ className: t, ...n }) {
	return /* @__PURE__ */ e("nav", {
		...n,
		className: [Q.bar, t].filter(Boolean).join(" ")
	});
}
function it({ label: t, children: n }) {
	return /* @__PURE__ */ e("section", {
		className: Q.actionRow,
		"aria-label": t,
		children: n
	});
}
function $({ children: t, color: n, label: r }) {
	return /* @__PURE__ */ e("div", {
		className: Q.tileCard,
		role: "status",
		"aria-label": r,
		style: { borderLeftColor: n },
		children: t
	});
}
function at({ label: n, items: i, columns: a = 4 }) {
	let o = r();
	return /* @__PURE__ */ e("div", {
		className: Q.guide,
		role: "group",
		"aria-label": n,
		style: { gridTemplateColumns: "repeat(" + a + ",minmax(0,1fr))" },
		children: i.map(({ name: n, icon: r, color: i, text: a }, s) => /* @__PURE__ */ t("span", {
			tabIndex: 0,
			"aria-describedby": o + s,
			children: [
				r,
				n,
				/* @__PURE__ */ t(C, {
					id: o + s,
					children: [/* @__PURE__ */ e("b", {
						style: { color: i },
						children: n
					}), a]
				})
			]
		}, n))
	});
}
export { it as ActionRow, G as Alert, ie as Badge, S as Button, ae as CellGrid, Y as Choice, A as CopyField, J as Disclosure, R as Drawer, te as Dropdown, tt as ExpandableCard, q as Facts, oe as FallbackImage, ee as Field, O as FileButton, ue as Hint, le as HintGroup, se as IconMeter, $ as InfoCard, ne as InlineEdit, E as Input, at as Legend, W as LoadingBar, ce as LogList, M as Modal, L as Panel, U as Progress, H as SectionLabel, D as Select, de as ShortcutGrid, z as SlideUp, k as Slider, et as StatusIcon, re as Switch, B as TabRail, y as Theme, nt as Timeline, K as Toast, w as ToolButton, rt as Toolbar, C as Tooltip, I as WindowFrame, F as focusWindow, g as tokens, _ as tones, x as variants };
