"""Data exploration plots: class balance, message length and word clouds."""
import matplotlib
matplotlib.use("Agg")  # save plots to files instead of opening windows
import matplotlib.pyplot as plt
from wordcloud import WordCloud
from config import OUTPUTS_DIR


def explore_data(df):
    OUTPUTS_DIR.mkdir(exist_ok=True)
    print("\nClass counts:\n", df["label"].value_counts())

    # 1. Ham vs spam count
    ax = df["label"].value_counts().plot(kind="bar", color=["#2f9e6e", "#d6336c"], rot=0)
    ax.set_title("Ham vs Spam messages")
    ax.set_ylabel("Number of messages")
    plt.savefig(OUTPUTS_DIR / "class_distribution.png", dpi=150, bbox_inches="tight")
    plt.close()

    # 2. Spam messages tend to be longer
    df = df.assign(length=df["message"].str.len())
    print("\nAverage length (characters):\n", df.groupby("label")["length"].mean().round(1))
    df.groupby("label")["length"].plot(kind="hist", bins=40, alpha=0.6, legend=True)
    plt.title("Message length")
    plt.xlabel("Characters")
    plt.savefig(OUTPUTS_DIR / "message_length.png", dpi=150, bbox_inches="tight")
    plt.close()

    # 3. Most common words in each class
    for label in ["spam", "ham"]:
        words = " ".join(df[df["label"] == label]["cleaned"])
        cloud = WordCloud(width=900, height=450, background_color="white").generate(words)
        plt.imshow(cloud)
        plt.axis("off")
        plt.title(f"Most common words in {label}")
        plt.savefig(OUTPUTS_DIR / f"wordcloud_{label}.png", dpi=150, bbox_inches="tight")
        plt.close()
    print("EDA plots saved in outputs/")
