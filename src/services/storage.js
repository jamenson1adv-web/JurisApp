const storage = {
  salvarUsuario(usuario, senha) {
    localStorage.setItem("usuario", JSON.stringify({ usuario, senha }));
  },

  autenticar(usuario, senha) {
    const user = JSON.parse(localStorage.getItem("usuario"));
    return user && user.usuario === usuario && user.senha === senha;
  },

  salvarRecuperacao(email) {
    console.log("Recuperação enviada para:", email);
  },
};

export default storage;
