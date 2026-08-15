import unittest
import HtmlTestRunner
from test_libros_selenium import PruebasCrudLibros

suite = unittest.TestLoader().loadTestsFromTestCase(PruebasCrudLibros)
runner = HtmlTestRunner.HTMLTestRunner(output="reportes", report_title="Pruebas CRUD Libros", combine_reports=True, add_timestamp=False)
runner.run(suite)
