(function () {
  window.DesignArtifactTweaks = {
    load(defaults) {
      try {
        return Object.assign({}, defaults, JSON.parse(localStorage.getItem("design-artifact-tweaks") || "{}"));
      } catch {
        return Object.assign({}, defaults);
      }
    },
    save(edits) {
      const current = this.load({});
      const next = Object.assign({}, current, edits);
      localStorage.setItem("design-artifact-tweaks", JSON.stringify(next));
      return next;
    }
  };
})();
