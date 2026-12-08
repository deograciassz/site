from flask import Flask, render_template

app = Flask(
    __name__,
    template_folder="servicos",
    static_folder="STATIC",
    static_url_path="/static"
)

@app.route("/")
def inicio():
    return render_template("inte.html")

@app.route("/teste-css")
def teste_css():
    return app.send_static_file("inte.css")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5500)
