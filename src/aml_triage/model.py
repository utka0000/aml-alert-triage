"""LightGBM ranking model."""

import lightgbm as lgb
import numpy as np

from . import config

PARAMS = {
    "objective": "binary", "metric": "average_precision", "learning_rate": 0.03,
    "num_leaves": 63, "min_data_in_leaf": 100, "feature_fraction": 0.7,
    "bagging_fraction": 0.8, "bagging_freq": 1, "lambda_l2": 5.0,
    "seed": config.SEED, "deterministic": True, "force_row_wise": True, "verbose": -1,
}


def train(train_frame, val_frame, features):
    dtrain = lgb.Dataset(train_frame[features], train_frame.label)
    dval = lgb.Dataset(val_frame[features], val_frame.label, reference=dtrain)
    return lgb.train(PARAMS, dtrain, num_boost_round=2000, valid_sets=[dval],
                     callbacks=[lgb.early_stopping(100, verbose=False)])


def reasons(model, frame, features, top=5):
    """The features that pushed each alert's score up most, largest first."""
    contrib = model.predict(frame[features], pred_contrib=True)[:, :-1]
    order = np.argsort(-contrib, axis=1)[:, :top]
    return [[features[j] for j in row if contrib[i, j] > 0] for i, row in enumerate(order)]
