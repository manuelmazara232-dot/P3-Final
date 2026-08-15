import unittest
import uuid
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import StaleElementReferenceException

BASE_URL = "http://localhost:3000/"


class PruebasCrudLibros(unittest.TestCase):

    def setUp(self):
        opciones = webdriver.ChromeOptions()
        opciones.add_argument("--headless=new")
        self.driver = webdriver.Chrome(options=opciones)
        self.driver.get(BASE_URL)
        self.espera = WebDriverWait(self.driver, 10)

    def tearDown(self):
        self.driver.quit()

    def crear_libro(self, isbn, titulo, autor_nombre, autor_apellido, stock, precio, disponible):


        self.driver.find_element(By.ID, "isbn").clear()
        self.driver.find_element(By.ID, "isbn").send_keys(isbn)
        self.driver.find_element(By.ID, "titulo").clear()
        self.driver.find_element(By.ID, "titulo").send_keys(titulo)
        self.driver.find_element(By.ID, "autorNombre").clear()
        self.driver.find_element(By.ID, "autorNombre").send_keys(autor_nombre)
        self.driver.find_element(By.ID, "autorApellido").clear()
        self.driver.find_element(By.ID, "autorApellido").send_keys(autor_apellido)
        self.driver.find_element(By.ID, "stock").clear()
        self.driver.find_element(By.ID, "stock").send_keys(str(stock))
        self.driver.find_element(By.ID, "precio").clear()
        self.driver.find_element(By.ID, "precio").send_keys(str(precio))


        casilla = self.driver.find_element(By.ID, "disponible")


        if casilla.is_selected() != disponible:
            casilla.click()
        self.driver.find_element(By.ID, "btnGuardar").click()
        self.espera.until(EC.text_to_be_present_in_element((By.ID, "cuerpoTabla"), titulo))



    def obtener_fila(self, titulo):
        try:
            filas = self.driver.find_elements(By.CSS_SELECTOR, "#cuerpoTabla tr")
            for fila in filas:
                if titulo in fila.text:
                    return fila
        except StaleElementReferenceException:
            return None
        return None

    def test_titulo_de_pagina_y_tabla_visible(self):

        self.assertIn("CRUD de Libros", self.driver.title)

        self.assertTrue(self.driver.find_element(By.ID, "tablaLibros").is_displayed())


    def test_crear_libro(self):

        titulo = "Libro Selenium " + uuid.uuid4().hex[:6]

        self.crear_libro("SEL-" + uuid.uuid4().hex[:8], titulo, "Autor", "Prueba", 5, 20, True)

        fila = self.obtener_fila(titulo)

        self.assertIsNotNone(fila)
        self.assertIn("Sí", fila.text)

    def test_buscar_libro_por_titulo(self):

        titulo = "Buscable " + uuid.uuid4().hex[:6]
        self.crear_libro("SEL-" + uuid.uuid4().hex[:8], titulo, "Autor", "Prueba", 3, 12, False)

        campo_busqueda = self.driver.find_element(By.ID, "busqueda")
        campo_busqueda.clear()
        campo_busqueda.send_keys(titulo)

        self.driver.find_element(By.ID, "btnBuscar").click()
        self.espera.until(EC.text_to_be_present_in_element((By.ID, "cuerpoTabla"), titulo))

        filas = self.driver.find_elements(By.CSS_SELECTOR, "#cuerpoTabla tr")


        self.assertEqual(len(filas), 1)
        self.assertIn(titulo, filas[0].text)

    def test_editar_libro(self):
        titulo = "Editable " + uuid.uuid4().hex[:6]

        self.crear_libro("SEL-" + uuid.uuid4().hex[:8], titulo, "Autor", "Prueba", 4, 30, True)

        fila = self.obtener_fila(titulo)
        fila.find_element(By.XPATH, ".//button[text()='Editar']").click()



        campo_stock = self.driver.find_element(By.ID, "stock")
        campo_stock.clear()
        campo_stock.send_keys("99")


        self.driver.find_element(By.ID, "btnGuardar").click()
        self.espera.until(EC.text_to_be_present_in_element((By.ID, "cuerpoTabla"), "99"))

        fila_actualizada = self.obtener_fila(titulo)

        self.assertIn("99", fila_actualizada.text)

    def test_eliminar_libro(self):
        titulo = "Eliminable " + uuid.uuid4().hex[:6]

        self.crear_libro("SEL-" + uuid.uuid4().hex[:8], titulo, "Autor", "Prueba", 2, 10, True)


        fila = self.obtener_fila(titulo)
        fila.find_element(By.XPATH, ".//button[text()='Eliminar']").click()


        self.espera.until(EC.alert_is_present())
        self.driver.switch_to.alert.accept()
        self.espera.until(lambda navegador: self.obtener_fila(titulo) is None)

        self.assertIsNone(self.obtener_fila(titulo))


if __name__ == "__main__":
    unittest.main()