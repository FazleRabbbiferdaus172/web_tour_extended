from odoo.tests import HttpCase
from odoo.tests.common import tagged


@tagged('post_install', 'demo_tour_assert','-at_install')
class TestUi(HttpCase):
    def test_tour(self):
        self.start_tour("/odoo", 'demo_tour_assert_from_code', login="admin", watch=True)
