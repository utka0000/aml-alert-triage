"""Settings that shape the results. All were fixed before looking at the test days."""

WINDOW_DAYS = 3          # look-back for "recent" behaviour, including the alert day
WARMUP_DAYS = 1          # first day has no history, so it is not used for training
VAL_DAYS = 2             # used only to decide when to stop training
TEST_DAYS = 2            # the last days, never used in training

REVIEWS_PER_DAY = 500    # headline investigator capacity
WORKLOADS = [100, 250, 500, 1000, 2000]

# A day belongs to the main period if it has at least this share of the busiest
# day's volume. IBM's files end with a thin tail made up almost entirely of
# laundering, which would make any model look good, so the tail is dropped.
MIN_DAY_VOLUME_SHARE = 0.01

RULE_PERCENTILE = 0.995  # how extreme behaviour must be for a rule to fire
MAX_HUB_DEGREE = 50      # accounts with more links are skipped in path searches

LLM_MODEL = "claude-opus-5-6"
SEED = 7
