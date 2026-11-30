/**
  Chrome for Testing at the revision Playwright 1.65.1 launches.

  The zip is the browser from `playwright-core` `browsers.json` (Chrome 159.0.8154.6).
  Linux binaries are linked against the host, so `autoPatchelfHook` points them at
  Nix libraries. `$out/bin/chrome` is the executable Vitest should launch.
*/
{
  lib,
  stdenv,
  fetchzip,
  autoPatchelfHook,
  alsa-lib,
  at-spi2-atk,
  at-spi2-core,
  atk,
  cairo,
  cups,
  dbus,
  expat,
  fontconfig,
  freetype,
  gdk-pixbuf,
  glib,
  gtk3,
  libdrm,
  libgbm,
  libGL,
  libxkbcommon,
  makeFontsConf,
  mesa,
  nspr,
  nss,
  pango,
  pciutils,
  systemd,
  vulkan-loader,
  xorg,
}:
let
  version = "159.0.8154.6";
  sources = {
    x86_64-linux = {
      url = "https://cdn.playwright.dev/builds/cft/${version}/linux64/chrome-linux64.zip";
      hash = "sha256-Et5CcrzLyvC+lZoAXX26FjWducGf7P02kMLZ32Zq7fk=";
      exe = "chrome-linux64/chrome";
    };
    aarch64-darwin = {
      url = "https://cdn.playwright.dev/builds/cft/${version}/mac-arm64/chrome-mac-arm64.zip";
      hash = "sha256-eDKWZd9qOqZIbjrXypzDMh3ivvJwZI75+NzCVlHw8CA=";
      exe = "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";
    };
  };
  source =
    sources.${stdenv.hostPlatform.system}
      or (throw "No Chrome for Testing build for ${stdenv.hostPlatform.system}");
  # Column-0 shebang. Node spawns this directly and will not run a script whose
  # interpreter line is indented. `$out` is this package, baked in at build time.
  # An empty fontconfig is enough for headless Chrome; the system file is absent
  # in the sandbox and Chrome exits if FONTCONFIG_FILE is unset.
  fontconfigFile = makeFontsConf { fontDirectories = [ ]; };
  wrapper = ''
    #!${stdenv.shell}
    ${lib.optionalString stdenv.hostPlatform.isLinux ''
      export FONTCONFIG_FILE=${fontconfigFile}
    ''}
    exec ${lib.escapeShellArg "${placeholder "out"}/libexec/${source.exe}"} "$@"
  '';
in
stdenv.mkDerivation {
  pname = "chrome-for-testing";
  inherit version;

  src = fetchzip {
    inherit (source) url hash;
    stripRoot = false;
  };

  # Stripping the app bundle invalidates the Mach-O images the helpers load.
  dontStrip = true;

  nativeBuildInputs = lib.optionals stdenv.hostPlatform.isLinux [ autoPatchelfHook ];
  buildInputs = lib.optionals stdenv.hostPlatform.isLinux [
    alsa-lib
    at-spi2-atk
    at-spi2-core
    atk
    cairo
    cups
    dbus
    expat
    fontconfig
    freetype
    gdk-pixbuf
    glib
    gtk3
    libdrm
    libgbm
    libGL
    libxkbcommon
    mesa
    nspr
    nss
    pango
    pciutils
    systemd
    vulkan-loader
    xorg.libX11
    xorg.libXcomposite
    xorg.libXdamage
    xorg.libXext
    xorg.libXfixes
    xorg.libXrandr
    xorg.libxcb
    xorg.libxshmfence
    stdenv.cc.cc.lib
  ];

  # Chrome dlopens these; autoPatchelf only rewrites NEEDED entries.
  appendRunpaths = lib.optionalString stdenv.hostPlatform.isLinux (
    lib.makeLibraryPath [
      libGL
      pciutils
      vulkan-loader
    ]
  );

  installPhase = ''
        runHook preInstall
        mkdir -p "$out/libexec" "$out/bin"
        cp -a . "$out/libexec/"
        cat > "$out/bin/chrome" << 'END'
    ${wrapper}
    END
        chmod +x "$out/bin/chrome"
        runHook postInstall
  '';

  # The zip ships a Vulkan loader linked against the host. Point it at Nix's.
  postFixup = lib.optionalString stdenv.hostPlatform.isLinux ''
    rm -f "$out/libexec/chrome-linux64/libvulkan.so.1"
    ln -s "${lib.getLib vulkan-loader}/lib/libvulkan.so.1" "$out/libexec/chrome-linux64/libvulkan.so.1"
  '';

  doInstallCheck = true;
  # Chrome 151+ creates `<default profile>-headless` unless `--user-data-dir`
  # is set, and the sandbox home is not a writable profile root.
  installCheckPhase = ''
    export HOME=$TMPDIR
    mkdir -p "$TMPDIR/chrome-profile"
    "$out/bin/chrome" \
      --headless=new \
      --no-sandbox \
      --disable-gpu \
      --disable-dev-shm-usage \
      --user-data-dir="$TMPDIR/chrome-profile" \
      --version
  '';

  meta.mainProgram = "chrome";
}
