"""Source-level regression checks; no Roblox runtime required.
Run: python -m unittest discover -s luxury-life-tycoon/roblox/tests -p 'test_ingress_contract.py'
"""
import pathlib
import unittest

SOURCE = pathlib.Path(__file__).resolve().parents[1] / "src/server/Tycoon.server.lua"


class IngressContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = SOURCE.read_text(encoding="utf-8")

    def check_budget(self, start, field, capacity, rate, rejection):
        body = self.source.split(start, 1)[1]
        cap = f"s.{field}=math.min({capacity},(s.{field} or {capacity})+elapsed*{rate})"
        reject = f"if s.{field}<1 then return {rejection} end"
        debit = f"s.{field}-=1"
        self.assertIn(cap, body)
        self.assertIn(reject, body)
        self.assertIn(debit, body)
        self.assertLess(body.index(cap), body.index(reject))
        self.assertLess(body.index(reject), body.index(debit))
        return body

    def test_world_budget(self):
        self.check_budget("local function allowWorldPrompt(s)", "worldPromptTokens", 6, 4, "false")

    def test_career_budget(self):
        self.check_budget("local function allowCareerAttempt(s)", "careerIngressTokens", 4, 2, "false")

    def test_remote_budget_precedes_payload_validation(self):
        body = self.check_budget("remote.OnServerInvoke=function(p,action,id)", "actionIngressTokens", 12, 10, "nil")
        self.assertLess(body.index("s.actionIngressTokens-=1"), body.index('typeof(action)~="string"'))
        self.assertLess(body.index("s.actionIngressTokens-=1"), body.index('typeof(id)~="number"'))


if __name__ == "__main__":
    unittest.main()
