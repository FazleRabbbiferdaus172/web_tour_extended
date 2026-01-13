# -*- coding: utf-8 -*-
# License LGPL-3 or later
{
    'name': "Web Tour Extension",

    'summary': "Extension of Web Tours that add functionality to add and execute asserts.",

    'description': """
                Extension of Web Tours that add functionality to add and execute asserts.
    """,

    'author': "Fazle Rabbi Ferdaus",

    'category': 'Web',
    'version': '18.0.1.0.0',

    'depends': ['web'],

    'data': [
    ],
    'assets': {
        'web.assets_backend': [
            'web_tours_ext/static/src/**/*',
        ],
        'web.assets_tests': [
            'web_tours_ext/static/tests/tours/**/*',
        ],
    },
    'installable': True,
    'license': 'LGPL-3',
}
