import pytest

from aml_triage import data, features, sample


@pytest.fixture(scope="session")
def practice(tmp_path_factory):
    path = tmp_path_factory.mktemp("d") / "practice.csv"
    sample.generate(path)
    con = data.connect()
    info = data.load(con, path)
    features.build(con)
    return con, info, features.load_frame(con)
