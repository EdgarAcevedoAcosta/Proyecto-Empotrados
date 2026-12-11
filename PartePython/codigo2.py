import time
import network
import urequests

PIN_LED = 2
PIN_BUZZER = 4
PIN_SENSOR_FLAMA = 5
PIN_BOTON = 13
PIN_SENSOR_TEMPERATURA = 34

TEMP_LIMITE = 50.0
PUERTO_SERIAL = 'COM4'
BAUDIOS = 115200

WIFI_SSID = "WIFI_EJEMPLO"
WIFI_PASS = "CONTRA"

DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "",
    "database": "alarma_incendios"
}


try:
    from machine import Pin, ADC
    import sys
    import select
    ES_ESP32 = True
except ImportError:
    import serial
    import mysql.connector
    from datetime import datetime
    ES_ESP32 = False


def ejecutar_en_esp32():
    led = Pin(PIN_LED, Pin.OUT)
    buzzer = Pin(PIN_BUZZER, Pin.OUT)
    sensor_flama = Pin(PIN_SENSOR_FLAMA, Pin.IN)
    boton = Pin(PIN_BOTON, Pin.IN, Pin.PULL_UP)

    sensor_temp = ADC(Pin(PIN_SENSOR_TEMPERATURA))
    sensor_temp.atten(ADC.ATTN_11DB)

    alarma_activa = False
    alarma_silenciada = False
    estado_parpadeo = 0

    t_anterior_parpadeo = time.ticks_ms()
    t_anterior_envio = time.ticks_ms()

    poll_serial = select.poll()
    poll_serial.register(sys.stdin, select.POLLIN)

    while True:
        ahora = time.ticks_ms()

        # 1. Leer Serial desde PC (NoDelay)
        if poll_serial.poll(0):
            comando = sys.stdin.readline().strip().upper()
            if comando == "SILENCIAR":
                alarma_activa = False
                alarma_silenciada = True
                led.value(0)
                buzzer.value(0)
            elif comando == "RESET":
                alarma_silenciada = False

        # 2. Leer Sensores
        lectura = sensor_temp.read()
        temperatura = (lectura * (3.3 / 4095.0)) * 100.0
        hay_flama = (sensor_flama.value() == 0)
        peligro = (temperatura >= TEMP_LIMITE) or hay_flama

        # 3. Control de Alarma y Botón
        if peligro and not alarma_silenciada:
            alarma_activa = True
        elif not peligro:
            alarma_activa = False
            alarma_silenciada = false

        if boton.value() == 0:
            alarma_activa = False
            alarma_silenciada = True
            led.value(0)
            buzzer.value(0)

        # 4. Parpadeo LED y Buzzer cada 300ms (NoDelay)
        if alarma_activa:
            if time.ticks_diff(ahora, t_anterior_parpadeo) >= 300:
                t_anterior_parpadeo = ahora
                estado_parpadeo = 1 - estado_parpadeo
                led.value(estado_parpadeo)
                buzzer.value(estado_parpadeo)
        else:
            led.value(0)
            buzzer.value(0)

        # 5. Enviar datos por Serial cada 1000ms (NoDelay)
        if time.ticks_diff(ahora, t_anterior_envio) >= 1000:
            t_anterior_envio = ahora
            estado = "ALERTA" if alarma_activa else ("SILENCIADA" if alarma_silenciada else "NORMAL")
            flama_txt = "SI" if hay_flama else "NO"
            print(f"{temperatura:.1f},{flama_txt},{estado}")

        time.sleep_ms(5)

def ejecutar_en_pc():
    conexion = mysql.connector.connect(**DB_CONFIG)
    cursor = conexion.cursor()
    arduino = serial.Serial(PUERTO_SERIAL, BAUDIOS, timeout=0)
    buffer_serial = ""

    print(f"Modo PC activo: Escuchando {PUERTO_SERIAL} y guardando en MySQL...")

    try:
        while True:
            if arduino.in_waiting > 0:
                buffer_serial += arduino.read(arduino.in_waiting).decode('utf-8', errors='ignore')
                while "\n" in buffer_serial:
                    linea, buffer_serial = buffer_serial.split("\n", 1)
                    datos = linea.strip().split(",")
                    if len(datos) == 3:
                        try:
                            temp = float(datos[0])
                            estado = datos[1].strip()
                            fecha = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

                            if not conexion.is_connected():
                                conexion.reconnect()

                            sql = "INSERT INTO lecturas (temperatura, estado, fecha_hora) VALUES (%s, %s, %s, %s)"
                            cursor.execute(sql, (temp, estado, fecha))
                            conexion.commit()
                            print(f"[{fecha}] Temp: {temp}°C | Estado: {estado}")
                        except ValueError:
                            pass
            time.sleep(0.005)
    except KeyboardInterrupt:
        print("\nDetenido por el usuario.")
    finally:
        arduino.close()
        cursor.close()
        conexion.close()


# ==============================================================================
# INICIO DEL PROGRAMA
# ==============================================================================
if __name__ == "__main__":
    if ES_ESP32:
        ejecutar_en_esp32()
    else:
        ejecutar_en_pc()
