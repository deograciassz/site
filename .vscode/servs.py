from flask import Flask, render_template

app = Flask(__name__, template_folder="servicos", static_folder="static")

@app.route("/")
def inicio():
    return render_template("inte.html")

@app.route("/cadastro")
def cadastro():
    return render_template("cadastro.html")

@app.route("/resultados")
def resultados():
    return render_template("resultados.html")

if __name__ == "__main__":
    app.run(debug=True, port=5500)