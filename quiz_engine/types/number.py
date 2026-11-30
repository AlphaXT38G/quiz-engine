"""Numbers: a numeric answer typed by hand.

    {"type": "num", "question": "How many bits of security does a Caesar cipher offer?",
     "answer": 4.64, "tolerance": 0.05, "unit": "bits"}

`answer` is the right number. `tolerance` (default 0) is how far the typed number may be from it,
in the same unit: 4.6 and 4.7 are right above. `unit` (optional) is shown after the box and with
the right answer. The browser reads "1 000", "1'000", "4,6" and "2.5e6" as numbers.
"""


def _number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def check_num(q):
    if not _number(q.get("answer")):
        return "\"answer\" must be a number"
    t = q.get("tolerance", 0)
    if not (_number(t) and t >= 0):
        return "\"tolerance\" must be a number, 0 or more"
    if "unit" in q and not (isinstance(q["unit"], str) and q["unit"].strip()):
        return "\"unit\" must be a non-empty string"
    return None


TYPES = {
    "num": {"keys": {"answer", "tolerance", "unit"}, "check": check_num},
}
