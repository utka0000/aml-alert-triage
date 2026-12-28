"""Charts and a plain results table."""

import json

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

NAMES = {"rules": "Rules engine", "rules_reranked": "Model re-orders rule alerts",
         "model": "Model ranks every account", "model_no_format": "Model without payment type"}
COLOURS = {"rules": "#8a94a3", "rules_reranked": "#e08a1e", "model": "#1c6fd1"}


def table(metrics):
    lines = ["| Reviews per day | " + " | ".join(NAMES.values()) + " |",
             "|---|" + "---|" * len(NAMES)]
    for k, row in metrics["workloads"].items():
        cells = [f"{row[q]['laundering_tx_recall']:.1%} ({row[q]['precision']:.1%})" for q in NAMES]
        lines.append(f"| {int(k):,} | " + " | ".join(cells) + " |")
    return "\n".join(lines)


def write(metrics, out):
    out.mkdir(parents=True, exist_ok=True)
    (out / "metrics.json").write_text(json.dumps(metrics, indent=2) + "\n")
    (out / "results.md").write_text(
        f"Data: {metrics['source']}\n\n"
        "Share of laundering transactions caught on the test days, with the share of reviewed "
        "alerts that were real in brackets.\n\n" + table(metrics) + "\n")
    ks = [int(k) for k in metrics["workloads"]]
    fig, ax = plt.subplots(figsize=(8, 4.5), dpi=150)
    for q, colour in COLOURS.items():
        ys = [100 * metrics["workloads"][str(k)][q]["laundering_tx_recall"] for k in ks]
        ax.plot(ks, ys, color=colour, linewidth=2, marker="o", markersize=5, label=NAMES[q])
    ax.set_xlabel("Alerts reviewed per day")
    ax.set_ylabel("Laundering transactions caught (%)")
    ax.set_title("Laundering caught at the same review workload", loc="left", fontweight="bold")
    ax.set_ylim(bottom=0)
    ax.grid(axis="y", color="#e3e7ec", linewidth=0.8)
    ax.spines[["top", "right"]].set_visible(False)
    ax.legend(frameon=False)
    if "practice" in metrics["source"]:
        fig.text(0.5, 0.5, "PRACTICE DATA", fontsize=40, color="#c00", alpha=0.15,
                 ha="center", va="center", rotation=20)
    fig.tight_layout()
    fig.savefig(out / "workload.png")
    plt.close(fig)
