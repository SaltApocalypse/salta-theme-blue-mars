import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useEffect as n, useId as r, useLayoutEffect as i, useRef as a, useState as o } from "react";
import { ArrowLeft as s, ArrowRight as c, Check as l, ChevronDown as u, ChevronRight as d, ChevronUp as f, Copy as p, LoaderCircle as m, Pencil as h, Radio as g, Scan as _, X as v } from "lucide-react";
// src/tokens.ts
var y = {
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
}, b = [
	"info",
	"progress",
	"success",
	"warning",
	"error"
], x = {
	theme: "_theme_k77fz_1",
	"blue-mars-content-in": "_blue-mars-content-in_k77fz_163",
	"blue-mars-media-in": "_blue-mars-media-in_k77fz_163",
	"blue-mars-focus-line": "_blue-mars-focus-line_k77fz_163",
	"blue-mars-indicator": "_blue-mars-indicator_k77fz_163"
};
// src/Theme.tsx
function S({ className: t, reduced: n, ...r }) {
	return /* @__PURE__ */ e("div", {
		...r,
		"data-blue-mars": "",
		"data-reduced": n,
		className: [x.theme, t].filter(Boolean).join(" ")
	});
}
var C = {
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
}, w = [
	"default",
	"primary",
	"secondary",
	"danger",
	"ghost",
	"outline",
	"success"
];
function T({ variant: n = "default", size: r, loading: i, block: a, confirming: o, className: s, disabled: c, children: l, type: u = "button", ...d }) {
	return /* @__PURE__ */ t("button", {
		...d,
		type: u,
		disabled: c || i,
		"aria-busy": i || d["aria-busy"],
		"data-size": r,
		"data-variant": n,
		"data-block": a || void 0,
		"data-confirming": o,
		className: [n === "default" ? void 0 : C[n], s].filter(Boolean).join(" ") || void 0,
		children: [i && /* @__PURE__ */ e(m, {
			className: C.spinner,
			size: 16,
			"aria-hidden": !0
		}), l]
	});
}
function E({ id: t, children: n }) {
	return /* @__PURE__ */ e("span", {
		role: "tooltip",
		id: t,
		className: C.tip,
		children: n
	});
}
function D({ label: n, tip: i = n, pressed: a, onClick: o, children: s, disabled: c }) {
	let l = r();
	return /* @__PURE__ */ t(T, {
		disabled: c,
		className: C.tool,
		"aria-label": n,
		"aria-pressed": a,
		"aria-describedby": l,
		onClick: o,
		children: [s, /* @__PURE__ */ e(E, {
			id: l,
			children: i
		})]
	});
}
var O = {
	row: "_row_1ngy3_33",
	inlineEdit: "_inlineEdit_1ngy3_35",
	drop: "_drop_1ngy3_41",
	popup: "_popup_1ngy3_59",
	menuIn: "_menuIn_1ngy3_226",
	tool: "_tool_1ngy3_176",
	copy: "_copy_1ngy3_187",
	progress: "_progress_1ngy3_214"
};
// src/Forms.tsx
function k(t) {
	return /* @__PURE__ */ e("input", { ...t });
}
function A(t) {
	return /* @__PURE__ */ e("select", { ...t });
}
function j({ children: n, ...r }) {
	return /* @__PURE__ */ t("label", {
		"data-file": "",
		"aria-disabled": r.disabled,
		children: [n, /* @__PURE__ */ e(k, {
			...r,
			type: "file"
		})]
	});
}
function M({ label: e, children: n }) {
	return /* @__PURE__ */ t("div", {
		className: O.row,
		children: [e, n]
	});
}
function ee({ label: r, items: i, value: s }) {
	let [c, d] = o(!1), f = a(null), p = a(null);
	return n(() => {
		if (!c) return;
		let e = (e) => {
			f.current?.contains(e.target) || d(!1);
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("focusin", e), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("focusin", e);
		};
	}, [c]), /* @__PURE__ */ t("div", {
		className: O.drop,
		ref: f,
		onKeyDown: (e) => {
			if (e.key === "Escape" && c && (e.stopPropagation(), e.preventDefault(), d(!1), p.current?.focus()), e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault(), d(!0);
				let t = e.target;
				requestAnimationFrame(() => {
					let n = Array.from(f.current?.querySelectorAll("div>button:not(:disabled)") ?? []).filter((e) => e !== p.current), r = n.indexOf(t), i = e.key === "ArrowDown";
					n.length && n[r === -1 ? i ? 0 : n.length - 1 : (r + (i ? 1 : -1) + n.length) % n.length]?.focus();
				});
			}
		},
		children: [/* @__PURE__ */ t(T, {
			ref: p,
			"aria-label": r,
			"aria-expanded": c,
			onClick: () => d(!c),
			children: [s ?? r, /* @__PURE__ */ e(u, { size: 14 })]
		}), c && /* @__PURE__ */ e("div", {
			className: O.popup,
			children: i.map((n) => /* @__PURE__ */ t(T, {
				disabled: !n.action,
				"data-selected": n.selected,
				onClick: () => {
					d(!1), p.current?.focus(), n.action?.();
				},
				children: [n.label, n.selected && /* @__PURE__ */ e(l, { size: 14 })]
			}, n.label))
		})]
	});
}
function te({ label: r, value: i, save: s, compact: c = !1, maxLength: u, resetKey: d }) {
	let [f, p] = o(), m = a(null);
	n(() => p(void 0), [i, d]);
	let g = f ?? i, _ = g !== i;
	function y() {
		p(void 0), c && requestAnimationFrame(() => m.current?.focus({ preventScroll: !0 }));
	}
	function b() {
		g.trim() && (g.trim() !== i && s(g.trim()), y());
	}
	return c && f === void 0 ? /* @__PURE__ */ t("span", {
		className: O.inlineEdit,
		"data-compact": c || void 0,
		children: [/* @__PURE__ */ e("strong", {
			title: i,
			children: i
		}), /* @__PURE__ */ e(T, {
			ref: m,
			"aria-label": "Edit " + r.toLowerCase(),
			title: "Edit " + r.toLowerCase(),
			onClick: () => p(i),
			children: /* @__PURE__ */ e(h, {})
		})]
	}) : /* @__PURE__ */ t("span", {
		className: O.inlineEdit,
		"data-compact": c || void 0,
		children: [
			/* @__PURE__ */ e(k, {
				"aria-label": r,
				autoFocus: c,
				onFocus: c ? (e) => e.currentTarget.select() : void 0,
				maxLength: u,
				value: g,
				onChange: (e) => p(e.target.value),
				onKeyDown: (e) => {
					e.nativeEvent.isComposing || (e.key === "Enter" && b(), e.key === "Escape" && (c || _) && (e.stopPropagation(), e.preventDefault(), y()));
				}
			}),
			/* @__PURE__ */ e(T, {
				"aria-label": "Confirm " + r.toLowerCase(),
				disabled: !g.trim() || !_,
				onClick: b,
				children: /* @__PURE__ */ e(l, {})
			}),
			/* @__PURE__ */ e(T, {
				"aria-label": "Cancel " + r.toLowerCase(),
				disabled: !c && !_,
				onClick: y,
				children: /* @__PURE__ */ e(v, {})
			})
		]
	});
}
function ne({ label: n, on: r, set: i, disabled: a = !1, labels: o = ["Off", "On"] }) {
	return /* @__PURE__ */ t("label", {
		className: O.row,
		children: [n, /* @__PURE__ */ t("span", { children: [o[Number(r)], /* @__PURE__ */ e(k, {
			type: "checkbox",
			"aria-label": n,
			checked: r,
			disabled: a,
			onChange: (e) => i(e.target.checked)
		})] })]
	});
}
function N({ label: n, value: r, min: i = 0, max: a = 100, step: o = 10, disabled: s, set: c }) {
	return /* @__PURE__ */ t("label", {
		className: O.row,
		children: [n, /* @__PURE__ */ t("span", { children: [/* @__PURE__ */ e(k, {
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
function re({ value: r, label: i, copyLabel: s = "Copy", plain: c = !1 }) {
	let [u, d] = o(0), f = a(null);
	return n(() => d(0), [r]), n(() => {
		if (!u) return;
		let e = window.setTimeout(() => d(0), 2e3);
		return () => window.clearTimeout(e);
	}, [u]), /* @__PURE__ */ t("div", {
		className: O.copy,
		"data-plain": c || void 0,
		children: [c ? /* @__PURE__ */ e("code", {
			ref: f,
			"aria-label": i,
			translate: "no",
			title: r,
			children: r
		}) : /* @__PURE__ */ e(k, {
			"aria-label": i,
			readOnly: !0,
			value: r,
			onFocus: (e) => e.target.select()
		}), /* @__PURE__ */ e(T, {
			"aria-label": u ? "Copied" : s,
			"data-copied": u > 0 || void 0,
			size: c ? "sm" : void 0,
			onClick: async (e) => {
				let t = e.currentTarget.previousElementSibling;
				try {
					await navigator.clipboard.writeText(r), d((e) => e + 1);
				} catch {
					d(0), t instanceof HTMLInputElement ? (t.focus(), t.select()) : f.current && window.getSelection()?.selectAllChildren(f.current);
				}
			},
			children: e(u ? l : p, { size: 16 })
		})]
	});
}
var P = {
	window: "_window_aqyq2_1",
	settingsWindow: "_settingsWindow_aqyq2_43",
	wide: "_wide_aqyq2_95",
	drawer: "_drawer_aqyq2_125",
	notices: "_notices_aqyq2_149",
	fold: "_fold_aqyq2_178",
	feed: "_feed_aqyq2_189",
	panel: "_panel_aqyq2_213",
	rail: "_rail_aqyq2_214",
	railHost: "_railHost_aqyq2_228",
	bookmarks: "_bookmarks_aqyq2_235",
	pages: "_pages_aqyq2_332",
	railPage: "_railPage_aqyq2_338",
	railIn: "_railIn_aqyq2_536",
	railTrack: "_railTrack_aqyq2_439",
	edgeHandle: "_edgeHandle_aqyq2_500"
};
// src/Surfaces.tsx
function ie({ title: n, children: r, close: o, wide: s = !1, clear: c = !1 }) {
	let l = a(null);
	return i(() => {
		let e = l.current;
		return e.showModal(), () => e.close();
	}, []), /* @__PURE__ */ t("dialog", {
		ref: l,
		"data-clear": c,
		"aria-label": n,
		className: s ? P.wide : "",
		onCancel: (e) => {
			e.preventDefault(), o?.();
		},
		children: [/* @__PURE__ */ t("header", { children: [/* @__PURE__ */ e("h2", { children: n }), o && /* @__PURE__ */ e(T, {
			"aria-label": "Close",
			onClick: o,
			children: /* @__PURE__ */ e(v, { size: 18 })
		})] }), r]
	});
}
var F = [];
function I(e) {
	let t = F.indexOf(e);
	t >= 0 && F.splice(t, 1), F.push(e), F.forEach((t, n) => {
		t.style.zIndex = String(n + 10), t.dataset.front = String(t === e);
	});
}
function ae(e) {
	let t = F.find((t) => !t.inert && t.getAttribute("aria-label")?.startsWith(e));
	t && (t.focus(), I(t));
}
function oe({ title: r, close: i, children: o, back: s = !1, wide: c = !1, closeLabel: l = "Close window" }) {
	let u = a(null), d = a([0, 0]), f = a(i);
	f.current = i;
	function p(e, t) {
		let n = u.current;
		n.style.left = Math.max(0, Math.min(e, innerWidth - n.offsetWidth)) + "px";
		let r = n.closest("[data-blue-mars]")?.querySelector("[data-window-boundary]")?.getBoundingClientRect().bottom ?? 0;
		n.style.top = Math.max(r, Math.min(t, innerHeight - n.offsetHeight)) + "px";
	}
	return n(() => {
		let e = u.current, t = document.activeElement;
		I(e), e.focus({ preventScroll: !0 });
		function n() {
			p(e.offsetLeft, e.offsetTop);
		}
		let r = (t) => {
			t.key !== "Escape" || t.defaultPrevented || F.at(-1) !== e || e.inert || document.querySelector("dialog[open]") || (t.preventDefault(), f.current());
		};
		return window.addEventListener("resize", n), window.addEventListener("keydown", r), () => {
			window.removeEventListener("resize", n), window.removeEventListener("keydown", r);
			let i = F.at(-1) === e;
			if (F.splice(F.indexOf(e), 1), i) {
				let e = F.at(-1);
				e && I(e), t?.isConnected && !t.closest("[inert]") && (!e || e.contains(t)) ? t.focus({ preventScroll: !0 }) : e?.focus({ preventScroll: !0 });
			}
		};
	}, []), /* @__PURE__ */ t("section", {
		className: P.window + " " + (c ? P.settingsWindow : ""),
		inert: s,
		ref: u,
		tabIndex: -1,
		role: "dialog",
		"aria-label": r,
		onFocusCapture: (e) => I(e.currentTarget),
		onPointerDownCapture: (e) => {
			I(e.currentTarget), e.target.closest("input,button,select,label") || e.currentTarget.focus({ preventScroll: !0 });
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
			children: [/* @__PURE__ */ t("strong", { children: [/* @__PURE__ */ e(g, { size: 17 }), r] }), /* @__PURE__ */ e(T, {
				"aria-label": l,
				onClick: i,
				children: /* @__PURE__ */ e(v, { size: 17 })
			})]
		}), o]
	});
}
function se({ className: t, ...n }) {
	return /* @__PURE__ */ e("section", {
		...n,
		className: [P.panel, t].filter(Boolean).join(" ")
	});
}
function L({ title: n, close: r, closeLabel: i = "Close", children: a, footer: o, className: s }) {
	return /* @__PURE__ */ t("aside", {
		"aria-label": n,
		className: [P.drawer, s].filter(Boolean).join(" "),
		children: [
			/* @__PURE__ */ t("header", { children: [/* @__PURE__ */ e("h2", { children: n }), /* @__PURE__ */ e(T, {
				"aria-label": i,
				onClick: r,
				children: /* @__PURE__ */ e(v, { size: 17 })
			})] }),
			/* @__PURE__ */ e("div", {
				"data-tip-scroll": "",
				"data-salta-motion": "content",
				children: a
			}),
			o
		]
	});
}
function R({ label: n, region: i, children: a, icon: s, id: c, className: l }) {
	let u = r(), [d, p] = o(!1);
	return /* @__PURE__ */ t("aside", {
		className: [P.notices, l].filter(Boolean).join(" "),
		"data-open": d,
		children: [/* @__PURE__ */ t(T, {
			"aria-expanded": d,
			"aria-controls": c ?? u,
			onClick: () => p(!d),
			children: [
				s,
				n,
				/* @__PURE__ */ e(f, { size: 15 })
			]
		}), /* @__PURE__ */ e("div", {
			className: P.fold,
			inert: !d,
			children: /* @__PURE__ */ e("div", {
				id: c ?? u,
				className: P.feed,
				role: "region",
				"aria-label": i,
				tabIndex: 0,
				children: a
			})
		})]
	});
}
function z({ label: i, tabs: s, active: c, onChange: l, heading: u, footer: f, side: p = "left", dock: m }) {
	let h = r(), g = (e) => h + "-tab-" + e, _ = (e) => h + "-page-" + e, y = a(null), b = a(null), x = a(null), S = a(void 0), C = a(null), [w, E] = o("closed"), D = !!m, O = m?.edge ?? p, k = !D || w !== "closed", A = !k && !!m?.autoHide;
	n(() => () => window.clearTimeout(S.current), [A]), n(() => {
		if (!D || !k) return;
		function e({ target: e }) {
			e instanceof Element && !y.current?.contains(e) && (e.closest("dialog, [role=\"alert\"]") || E("closed"));
		}
		return document.addEventListener("click", e, !0), () => document.removeEventListener("click", e, !0);
	}, [D, k]);
	function j() {
		E("closed"), requestAnimationFrame(() => (m?.autoHide ? b : x).current?.focus());
	}
	function M(e) {
		m && E("pinned"), l(e);
	}
	return /* @__PURE__ */ t("aside", {
		className: P.railHost,
		ref: y,
		"data-side": p,
		"data-dock": m ? w : void 0,
		"data-dock-edge": m && O,
		"data-slide": m && O !== p ? !0 : void 0,
		"data-decorated": m?.decorated || void 0,
		"data-edge": A || void 0,
		onPointerEnter: (e) => {
			m && e.pointerType === "mouse" && !k && (!A && O === p ? E("hover") : S.current = window.setTimeout(() => {
				if (!A) {
					let e = y.current?.querySelector("[role=\"tab\"]:hover"), t = s.find(({ id: t }) => g(t) === e?.id);
					t && l(t.id);
				}
				E("hover");
			}, 140));
		},
		onPointerLeave: (e) => {
			e.pointerType === "mouse" && window.clearTimeout(S.current), w === "hover" && E("closed");
		},
		onPointerDownCapture: (e) => {
			m && e.isPrimary && e.button === 0 && (window.clearTimeout(S.current), k && E("pinned"), e.pointerType === "mouse" || e.target.closest("input, textarea, select") || (C.current = {
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY
			}));
		},
		onPointerCancel: () => {
			C.current = null;
		},
		onPointerUp: (e) => {
			let t = C.current;
			if (!t || e.pointerId !== t.id) return;
			C.current = null;
			let n = (e.clientX - t.x) * (O === "left" ? 1 : -1), r = e.clientY - t.y;
			A && Math.hypot(n, r) < 10 ? S.current = window.setTimeout(() => E("pinned"), 120) : Math.abs(n) < Math.max(36, Math.abs(r) * 1.5) || E(n > 0 ? "pinned" : "closed");
		},
		onKeyDown: (e) => {
			m && k && e.key === "Escape" && (e.stopPropagation(), j());
		},
		children: [m?.autoHide && /* @__PURE__ */ e(T, {
			ref: b,
			className: P.edgeHandle,
			"aria-label": m.openLabel,
			"aria-controls": h,
			hidden: !A,
			onClick: () => {
				E("pinned"), requestAnimationFrame(() => x.current?.focus());
			},
			children: /* @__PURE__ */ e(d, {
				size: 16,
				"aria-hidden": !0
			})
		}), /* @__PURE__ */ t("div", {
			className: P.railTrack,
			children: [/* @__PURE__ */ e("div", {
				className: P.bookmarks,
				role: "tablist",
				"aria-label": i,
				"aria-orientation": "vertical",
				inert: A,
				children: s.map(({ id: n, label: r, icon: i }, a) => /* @__PURE__ */ t(T, {
					ref: n === c ? x : void 0,
					id: g(n),
					role: "tab",
					"aria-label": m ? r : n,
					"aria-selected": c === n,
					"aria-controls": _(n),
					tabIndex: c === n ? 0 : -1,
					onClick: () => M(n),
					onKeyDown: (e) => {
						let t = {
							ArrowDown: a + 1,
							ArrowUp: a - 1,
							Home: 0,
							End: s.length - 1
						}[e.key];
						if (t === void 0) return;
						e.preventDefault();
						let n = s[(t + s.length) % s.length]?.id;
						n !== void 0 && (M(n), document.getElementById(g(n))?.focus());
					},
					children: [i, !m && /* @__PURE__ */ e("span", { children: r })]
				}, n))
			}), /* @__PURE__ */ t("div", {
				id: h,
				className: P.rail,
				"data-rail": "",
				inert: !k,
				children: [
					m ? /* @__PURE__ */ t("header", { children: [u, /* @__PURE__ */ e(T, {
						size: "sm",
						variant: "ghost",
						"aria-label": m.closeLabel,
						onClick: j,
						children: /* @__PURE__ */ e(v, { size: 16 })
					})] }) : u,
					/* @__PURE__ */ e("div", {
						className: P.pages,
						children: s.map(({ id: t, content: n }) => /* @__PURE__ */ e("section", {
							role: "tabpanel",
							id: _(t),
							"aria-labelledby": g(t),
							className: P.railPage,
							tabIndex: 0,
							"aria-hidden": c !== t,
							inert: c !== t,
							children: n
						}, t))
					}),
					f
				]
			})]
		})]
	});
}
var B = {
	kbd: "_kbd_vf33i_1",
	meter: "_meter_vf33i_21",
	logs: "_logs_vf33i_37",
	skills: "_skills_vf33i_60",
	skill: "_skill_vf33i_60",
	grid: "_grid_vf33i_107",
	loading: "_loading_vf33i_129",
	boot: "_boot_vf33i_218",
	toast: "_toast_vf33i_150",
	sectionLabel: "_sectionLabel_vf33i_156",
	choice: "_choice_vf33i_177",
	badge: "_badge_vf33i_187",
	facts: "_facts_vf33i_196",
	logRise: "_logRise_vf33i_218"
};
// src/Data.tsx
function V({ children: t }) {
	return /* @__PURE__ */ e("h3", {
		className: B.sectionLabel,
		children: t
	});
}
function H({ className: t, ...n }) {
	return /* @__PURE__ */ e("kbd", {
		...n,
		className: [B.kbd, t].filter(Boolean).join(" ")
	});
}
function U(t) {
	return /* @__PURE__ */ e("progress", {
		...t,
		className: [O.progress, t.className].filter(Boolean).join(" ")
	});
}
function W() {
	return /* @__PURE__ */ e("div", {
		className: B.loading,
		"aria-hidden": !0,
		children: /* @__PURE__ */ e("i", {})
	});
}
function G({ tone: t, children: n }) {
	return /* @__PURE__ */ e("span", {
		className: B.badge,
		"data-tone": t,
		children: n
	});
}
function K({ children: t }) {
	return /* @__PURE__ */ e("div", {
		role: "alert",
		children: t
	});
}
function ce({ tone: t, children: n }) {
	return /* @__PURE__ */ e("b", {
		role: "status",
		className: B.toast,
		"data-tone": t,
		children: n
	});
}
function le({ className: t, ...n }) {
	return /* @__PURE__ */ e("dl", {
		...n,
		className: [B.facts, t].filter(Boolean).join(" ")
	});
}
function ue({ summary: n, children: r, ...i }) {
	return /* @__PURE__ */ t("details", {
		...i,
		children: [/* @__PURE__ */ e("summary", { children: n }), r]
	});
}
function de({ className: t, ...n }) {
	return /* @__PURE__ */ e(T, {
		...n,
		className: [B.choice, t].filter(Boolean).join(" ")
	});
}
function et({ columns: t, rows: n, style: r, ...i }) {
	return /* @__PURE__ */ e("div", {
		...i,
		className: [B.grid, i.className].filter(Boolean).join(" "),
		style: {
			gridTemplateColumns: "repeat(" + t + ", minmax(0,1fr))",
			gridTemplateRows: "repeat(" + n + ", minmax(0,1fr))",
			...r
		}
	});
}
function tt({ children: t, src: n, ...r }) {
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
function nt({ value: n, max: r, label: i, icon: a }) {
	return /* @__PURE__ */ e("span", {
		className: B.meter,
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
function rt({ entries: n, reveal: r }) {
	return /* @__PURE__ */ e("div", {
		className: B.logs,
		"data-reveal": r,
		children: n.map(({ id: i, stamp: a, text: o, tone: s = "progress" }, c) => /* @__PURE__ */ t("div", {
			style: r ? {
				animationDelay: 220 + c * Math.min(90, 1600 / n.length) + "ms",
				animationPlayState: r
			} : void 0,
			children: [/* @__PURE__ */ e("small", { children: a }), /* @__PURE__ */ e("p", {
				"data-tone": s,
				children: o
			})]
		}, i))
	});
}
function q(e) {
	let t = e.querySelector("[role=\"tooltip\"]");
	if (!t) return;
	let n = e.closest("[data-tip-scroll]")?.getBoundingClientRect(), r = e.getBoundingClientRect(), i = (n?.bottom ?? innerHeight) - r.bottom;
	e.toggleAttribute("data-above", i < t.offsetHeight + 8 && r.top - (n?.top ?? 0) > i);
}
function it({ children: t }) {
	return /* @__PURE__ */ e("div", {
		className: B.skills,
		children: t
	});
}
function at({ label: n, children: i, ...a }) {
	let o = r();
	return /* @__PURE__ */ t("span", {
		...a,
		className: B.skill,
		tabIndex: 0,
		"aria-describedby": o,
		onPointerEnter: (e) => q(e.currentTarget),
		onFocus: (e) => q(e.currentTarget),
		children: [n, /* @__PURE__ */ e(E, {
			id: o,
			children: i
		})]
	});
}
var J = {
	grid: "_grid_1huod_1",
	shortcut: "_shortcut_1huod_5",
	cell: "_cell_1huod_45",
	summary: "_summary_1huod_71",
	row: "_row_1huod_82",
	card: "_card_1huod_82",
	status: "_status_1huod_108",
	timeline: "_timeline_1huod_141",
	selection: "_selection_1huod_173",
	indicator: "_indicator_1huod_179"
};
// src/Collections.tsx
function ot({ layout: n, cols: r, rows: i, items: s, onMove: c, onOpen: l, allowed: u = () => !0, className: d }) {
	let f = a(null), p = a(void 0), [m, h] = o(), g = (e) => {
		let t = f.current.getBoundingClientRect(), n = Math.floor((e.clientX - t.left) * r / t.width), a = Math.floor((e.clientY - t.top) * i / t.height);
		return n < 0 || n >= r || a < 0 || a >= i ? -1 : a * r + n;
	}, _ = (e) => ({
		gridColumn: e % r + 1,
		gridRow: Math.floor(e / r) + 1
	});
	return /* @__PURE__ */ t("div", {
		className: [J.grid, d].filter(Boolean).join(" "),
		style: {
			gridTemplateColumns: "repeat(" + r + ",minmax(0,1fr))",
			gridTemplateRows: "repeat(" + i + ",minmax(0,1fr))"
		},
		ref: f,
		"data-dragging": !!m,
		children: [m && Array.from({ length: r * i }, (t, n) => u(n) && /* @__PURE__ */ e("div", {
			className: J.cell,
			style: _(n),
			"data-target": m.target === n
		}, n)), s.map(({ id: e, icon: r, label: i }) => {
			let a = m?.id === e;
			return /* @__PURE__ */ t(T, {
				"data-id": e,
				"data-slot": n[e],
				className: J.shortcut,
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
function st({ label: t, tone: n, children: r }) {
	return /* @__PURE__ */ e("span", {
		role: "img",
		"aria-label": t,
		title: t,
		className: J.status,
		"data-state": n,
		children: r
	});
}
function ct({ selected: n, children: r, className: i, ...a }) {
	return /* @__PURE__ */ t(T, {
		...a,
		"aria-pressed": n,
		className: [J.selection, i].filter(Boolean).join(" "),
		children: [r, /* @__PURE__ */ e("span", {
			className: J.indicator,
			"aria-hidden": "true",
			children: /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(l, {
				size: 16,
				strokeWidth: 2.5
			}) })
		})]
	});
}
function lt({ image: n, title: r, description: i, extra: a, expanded: o, onToggle: s, children: c }) {
	return /* @__PURE__ */ t("div", {
		className: J.row,
		children: [/* @__PURE__ */ t("div", {
			className: J.summary,
			children: [/* @__PURE__ */ t(T, {
				className: J.card,
				"aria-expanded": o,
				onClick: s,
				children: [
					n,
					/* @__PURE__ */ t("span", { children: [/* @__PURE__ */ e("b", { children: r }), /* @__PURE__ */ e("small", { children: i })] }),
					/* @__PURE__ */ e(d, { size: 18 })
				]
			}), a]
		}), o && c]
	});
}
function ut({ start: n, end: r, value: i, segments: a }) {
	return /* @__PURE__ */ t("header", {
		className: J.timeline,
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
var Y = {
	tileCard: "_tileCard_1896o_1",
	guide: "_guide_1896o_31",
	actionRow: "_actionRow_1896o_75",
	bar: "_bar_1896o_104"
};
// src/Layout.tsx
function dt({ className: t, ...n }) {
	return /* @__PURE__ */ e("nav", {
		...n,
		className: [Y.bar, t].filter(Boolean).join(" ")
	});
}
function X({ label: t, children: n }) {
	return /* @__PURE__ */ e("section", {
		className: Y.actionRow,
		"aria-label": t,
		children: n
	});
}
function en({ children: t, color: n, label: r }) {
	return /* @__PURE__ */ e("div", {
		className: Y.tileCard,
		role: "status",
		"aria-label": r,
		style: { borderLeftColor: n },
		children: t
	});
}
function tn({ label: n, items: i, columns: a = 4 }) {
	let o = r();
	return /* @__PURE__ */ e("div", {
		className: Y.guide,
		role: "group",
		"aria-label": n,
		style: { gridTemplateColumns: "repeat(" + a + ",minmax(0,1fr))" },
		children: i.map(({ name: n, icon: r, color: i, text: a }, s) => /* @__PURE__ */ t("span", {
			tabIndex: 0,
			"aria-describedby": o + s,
			children: [
				r,
				n,
				/* @__PURE__ */ t(E, {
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
var Z = {
	tour: "_tour_7euy3_1",
	ring: "_ring_7euy3_21",
	card: "_card_7euy3_22",
	inner: "_inner_7euy3_88",
	meta: "_meta_7euy3_94",
	buttons: "_buttons_7euy3_95",
	track: "_track_7euy3_96",
	content: "_content_7euy3_128",
	hint: "_hint_7euy3_147"
}, Q = (e, t, n) => Math.max(t, Math.min(n, e));
function $(e, t, n, r, i) {
	let a = e.clientWidth, o = e.clientHeight, s = t.offsetWidth, c = t.offsetHeight, l = r?.getBoundingClientRect(), u = l && l.width > 0 && l.height > 0 && l.right > 0 && l.bottom > 0 && l.left < a && l.top < o;
	n.hidden = !u;
	let d = (a - s) / 2, f = (o - c) / 2, p;
	if (u) {
		let e = Math.max(2, l.left - 6), r = Math.min(a - 2, l.right + 6), u = Math.max(2, l.top - 6), m = Math.min(o - 2, l.bottom + 6);
		Object.assign(n.style, {
			left: e + "px",
			top: u + "px",
			width: r - e + "px",
			height: m - u + "px"
		});
		let h = (e + r) / 2, g = (u + m) / 2, _ = {
			top: u - c,
			bottom: o - m - c,
			left: e - s,
			right: a - r - s
		};
		p = _[i] >= 32 ? i : [
			"bottom",
			"top",
			"right",
			"left"
		].sort((e, t) => _[t] - _[e])[0], _[p] < 32 && (p = void 0), p && (d = Q(p === "left" ? e - s - 18 : p === "right" ? r + 18 : h - s / 2, 14, a - s - 14), f = Q(p === "top" ? u - c - 18 : p === "bottom" ? m + 18 : g - c / 2, 14, o - c - 14), t.style.setProperty("--tip-x", Q(h - d, 22, s - 22) + "px"), t.style.setProperty("--tip-y", Q(g - f, 22, c - 22) + "px"));
	}
	t.dataset.side = p ?? "center", t.style.left = d + "px", t.style.top = f + "px";
}
function nn({ steps: n, label: u = "Guided tour", labels: d, onClose: f }) {
	let [p, m] = o(0), h = a(null), g = a(null), v = a(null), y = a(null), b = r(), x = Math.min(p, n.length - 1), S = n[x], C = x === n.length - 1;
	if (i(() => {
		let e = h.current;
		if (e) return e.showModal(), y.current?.focus({ preventScroll: !0 }), () => e.close();
	}, [!!S]), i(() => {
		if (!S) return;
		let e = h.current, t = v.current, n = g.current, r = S.target?.() ?? null;
		r?.scrollIntoView({
			block: "nearest",
			inline: "nearest",
			behavior: "instant"
		});
		let i = () => $(e, t, n, r, S.placement ?? "bottom");
		i();
		let a = new ResizeObserver(i);
		for (let n of [
			e,
			t,
			r
		]) n && a.observe(n);
		return window.addEventListener("scroll", i, !0), window.addEventListener("resize", i), () => {
			a.disconnect(), window.removeEventListener("scroll", i, !0), window.removeEventListener("resize", i);
		};
	}, [S]), !S) return null;
	let w = () => f("skip");
	return /* @__PURE__ */ t("dialog", {
		ref: h,
		className: Z.tour,
		"aria-label": u,
		"aria-describedby": b,
		onCancel: (e) => {
			e.stopPropagation(), e.preventDefault(), w();
		},
		onKeyDown: (e) => {
			e.stopPropagation(), (e.key === "ArrowLeft" || e.key === "ArrowRight") && (e.preventDefault(), e.key === "ArrowLeft" ? m(Math.max(0, x - 1)) : C || m(x + 1));
		},
		children: [/* @__PURE__ */ e("div", {
			className: Z.ring,
			ref: g,
			"aria-hidden": !0,
			"data-tour-spotlight": ""
		}), /* @__PURE__ */ e("div", {
			className: Z.card,
			ref: v,
			"data-tour-card": "",
			children: /* @__PURE__ */ t("div", {
				className: Z.inner,
				children: [
					/* @__PURE__ */ t("div", {
						className: Z.meta,
						children: [
							/* @__PURE__ */ e(_, {
								size: 16,
								"aria-hidden": !0
							}),
							u,
							/* @__PURE__ */ t("span", { children: [
								String(x + 1).padStart(2, "0"),
								" / ",
								String(n.length).padStart(2, "0")
							] })
						]
					}),
					/* @__PURE__ */ e("div", {
						className: Z.track,
						"aria-hidden": !0,
						children: n.map((t, n) => /* @__PURE__ */ e("i", { "data-lit": n <= x }, n))
					}),
					/* @__PURE__ */ e("div", {
						id: b,
						"aria-live": "polite",
						"aria-atomic": "true",
						children: /* @__PURE__ */ t("div", {
							className: Z.content,
							children: [/* @__PURE__ */ e("strong", { children: S.title }), /* @__PURE__ */ e("div", { children: S.description })]
						}, x)
					}),
					/* @__PURE__ */ t("div", {
						className: Z.buttons,
						children: [
							/* @__PURE__ */ e(T, {
								size: "sm",
								variant: "ghost",
								onClick: w,
								children: d?.skip ?? "Skip"
							}),
							/* @__PURE__ */ t(T, {
								size: "sm",
								disabled: !x,
								onClick: () => m(x - 1),
								children: [/* @__PURE__ */ e(s, {
									size: 14,
									"aria-hidden": !0
								}), d?.previous ?? "Back"]
							}),
							/* @__PURE__ */ t(T, {
								ref: y,
								size: "sm",
								variant: "primary",
								onClick: () => C ? f("finish") : m(x + 1),
								children: [C ? d?.finish ?? "Finish" : d?.next ?? "Next", e(C ? l : c, {
									size: 14,
									"aria-hidden": !0
								})]
							})
						]
					})
				]
			})
		})]
	});
}
function rn({ step: n, label: r = "Guided action", progress: o }) {
	let s = a(null), c = a(null), l = a(null);
	return i(() => {
		let e = s.current, t = c.current, r = l.current, i = n.target?.();
		if (e.hidden = !i, !i) return;
		i.scrollIntoView({
			block: "nearest",
			inline: "nearest",
			behavior: "instant"
		});
		let a = () => $(e, t, r, i, n.placement ?? "bottom"), o = 0, u, d = () => {
			let e = i.getBoundingClientRect();
			u && e.x === u.x && e.y === u.y && e.width === u.width && e.height === u.height || (u = e, a()), o = requestAnimationFrame(d);
		};
		d();
		let f = new ResizeObserver(a);
		return f.observe(e), f.observe(t), () => {
			cancelAnimationFrame(o), f.disconnect();
		};
	}, [n]), /* @__PURE__ */ t("div", {
		ref: s,
		className: Z.hint,
		role: "status",
		"aria-label": r,
		"data-tour-hint": "",
		children: [/* @__PURE__ */ e("div", {
			className: Z.ring,
			ref: l,
			"aria-hidden": !0,
			"data-tour-spotlight": ""
		}), /* @__PURE__ */ e("div", {
			className: Z.card,
			ref: c,
			"data-tour-card": "",
			children: /* @__PURE__ */ t("div", {
				className: Z.inner,
				children: [/* @__PURE__ */ t("div", {
					className: Z.meta,
					children: [
						/* @__PURE__ */ e(_, {
							size: 16,
							"aria-hidden": !0
						}),
						r,
						o && /* @__PURE__ */ t("span", { children: [
							o.current,
							" / ",
							o.total
						] })
					]
				}), /* @__PURE__ */ t("div", {
					className: Z.content,
					children: [/* @__PURE__ */ e("strong", { children: n.title }), /* @__PURE__ */ e("div", { children: n.description })]
				}, n.title)]
			})
		})]
	});
}
export { X as ActionRow, K as Alert, G as Badge, T as Button, et as CellGrid, de as Choice, re as CopyField, ue as Disclosure, L as Drawer, ee as Dropdown, lt as ExpandableCard, le as Facts, tt as FallbackImage, M as Field, j as FileButton, at as Hint, it as HintGroup, nt as IconMeter, en as InfoCard, te as InlineEdit, k as Input, H as Kbd, tn as Legend, W as LoadingBar, rt as LogList, ie as Modal, se as Panel, U as Progress, V as SectionLabel, A as Select, ct as SelectionCard, ot as ShortcutGrid, R as SlideUp, N as Slider, st as StatusIcon, ne as Switch, z as TabRail, S as Theme, ut as Timeline, ce as Toast, D as ToolButton, dt as Toolbar, E as Tooltip, nn as Tour, rn as TourHint, oe as WindowFrame, ae as focusWindow, y as tokens, b as tones, w as variants };
