const dimensions = { aperture: [1774, 887], knot: [1600, 680], terrain: [1600, 680] };

export default function Artwork({ name, sizes, alt, loading = "lazy", ...props }) {
  const [width, height] = dimensions[name];
  const srcSet = [480, 960, width].map(size => {
    const suffix = size === width ? "" : "-" + size;
    return "/" + name + suffix + ".webp " + size + "w";
  }).join(", ");

  return <img src={'/' + name + '.webp'} srcSet={srcSet} sizes={sizes}
    width={width} height={height} alt={alt} loading={loading} {...props} />;
}
