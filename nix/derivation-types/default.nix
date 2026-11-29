{
  mkWranglerWebApp =
    pkgs: args:
    import ./wrangler-web-app {
      inherit (pkgs)
        lib
        stdenvNoCC
        pnpm
        fetchPnpmDeps
        pnpmConfigHook
        ;
      nodejs = pkgs.nodejs_26;
    } args;
}
