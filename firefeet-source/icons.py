#!/usr/bin/env python3
"""The sch1z0 desktop icons: 32x32 pixel art, drawn on the grid it is shown on.

One construction system for the whole set. Every object is a solid shape that
gets a 1px light rim on its top and left, a 1px dark rim on its bottom and
right, and a 1px black outline around its silhouette. Light comes from the top
left, the way it does in Windows 98. Screens and glass are flat and hand-shaded.
"""
W = H = 32

PAL = {
    'k': '#000000',  # outline
    'w': '#ffffff',  # white
    'e': '#dfdfdf',  # light neutral
    's': '#c0c0c0',  # silver
    'g': '#808080',  # grey
    'd': '#404040',  # dark grey
    'n': '#000080',  # navy
    'b': '#1084d0',  # window blue
    'c': '#008080',  # teal
    'C': '#00c0c0',  # light teal
    'Y': '#ffffcc',  # folder highlight
    'y': '#ffcc00',  # folder body
    'o': '#c08000',  # folder shadow
    'S': '#f0c0a0',  # skin
    'T': '#c08858',  # skin shadow
    'H': '#402000',  # hair
    'L': '#ffe080',  # gold highlight
    'K': '#d0a000',  # gold body
    'M': '#806000',  # gold shadow
    'G': '#00a000',  # led green
}


def rect_cells(x0, y0, x1, y1):
    return {(x, y) for y in range(y0, y1 + 1) for x in range(x0, x1 + 1)}


def round_cells(x0, y0, x1, y1, r):
    cells = set()
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            cx = min(max(x, x0 + r), x1 - r)
            cy = min(max(y, y0 + r), y1 - r)
            if ((x - cx) ** 2 + (y - cy) ** 2) <= r * r + r:
                cells.add((x, y))
    return cells


def disc_cells(cx, cy, r, ry=None):
    ry = r if ry is None else ry
    cells = set()
    for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
        for x in range(int(cx - r) - 1, int(cx + r) + 2):
            if ((x - cx) / r) ** 2 + ((y - cy) / ry) ** 2 <= 1.0:
                cells.add((x, y))
    return cells


class Canvas:
    def __init__(self):
        self.g = [['.'] * W for _ in range(H)]

    def p(self, x, y, c):
        if 0 <= x < W and 0 <= y < H:
            self.g[y][x] = c

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.p(x, y, c)

    def shape(self, cells, mid, hi, lo):
        """Solid object: mid body, light top/left rim, dark bottom/right rim."""
        for x, y in cells:
            self.p(x, y, mid)
        for x, y in cells:
            if (x, y - 1) not in cells or (x - 1, y) not in cells:
                self.p(x, y, hi)
        for x, y in cells:
            if (x, y + 1) not in cells or (x + 1, y) not in cells:
                self.p(x, y, lo)

    def outline(self, cells):
        """1px black edge just outside a shape."""
        ring = set()
        for x, y in cells:
            for dx, dy in ((0, -1), (0, 1), (-1, 0), (1, 0)):
                n = (x + dx, y + dy)
                if n not in cells:
                    ring.add(n)
        for x, y in ring:
            self.p(x, y, 'k')

    def draw(self, cells, mid, hi, lo):
        self.shape(cells, mid, hi, lo)
        self.outline(cells)

    def rows(self):
        return [''.join(r) for r in self.g]


# ---------------------------------------------------------------- the icons

def home():
    """A monitor: the club's own machine."""
    c = Canvas()
    c.draw(rect_cells(9, 27, 22, 29), 's', 'e', 'g')          # base
    c.draw(rect_cells(14, 24, 17, 26), 's', 'e', 'g')         # neck
    c.draw(rect_cells(2, 4, 29, 23), 's', 'e', 'g')           # bezel
    c.rect(5, 7, 26, 20, 'k')                                 # recessed screen frame
    c.rect(6, 8, 25, 19, 'n')
    c.rect(6, 8, 25, 9, 'b')
    c.rect(6, 8, 7, 19, 'b')
    c.rect(8, 10, 9, 11, 'c')                                 # glass sheen
    c.p(25, 22, 'G')                                          # power led
    return c.rows()


def about():
    """A document with a folded corner."""
    c = Canvas()
    x0, y0, x1, y1, fold = 7, 3, 25, 29, 6
    page = rect_cells(x0, y0, x1, y1)
    for y in range(y0, y0 + fold):
        for x in range(x1 - fold + 1, x1 + 1):
            if (x - (x1 - fold)) + (y - y0) > fold:
                page.discard((x, y))
    c.shape(page, 'w', 'w', 'e')
    # the fold: light face with a dark crease along the diagonal
    for i in range(1, fold):
        for j in range(1, fold):
            if i + j <= fold:
                c.p(x1 - fold + i, y0 + j, 'e')
    for i in range(1, fold):
        c.p(x1 - fold + i, y0 + fold - i, 'g')
    c.outline(page)
    c.rect(10, 8, 20, 9, 'n')                                 # heading
    for y in (13, 16, 19):
        c.rect(10, y, 22, y, 'g')                             # text
    c.rect(10, 22, 17, 22, 'g')
    return c.rows()


def members():
    """Two members: head and shoulders, one behind the other."""
    c = Canvas()

    def figure(cx, cy, r, sx0, sx1, shirt, hi, lo, hair='H'):
        c.draw(rect_cells(cx - 1, cy + r - 2, cx + 1, cy + r + 1), 'S', 'S', 'T')   # neck
        shoulders = round_cells(sx0, cy + r, sx1, 29, 3)
        c.draw(shoulders, shirt, hi, lo)
        head = disc_cells(cx, cy, r, r + 1)
        c.shape(head, 'S', 'S', 'T')
        for x, y in head:                                     # hair cap
            if y <= cy - 2:
                c.p(x, y, hair)
        c.outline(head)

    figure(23, 11, 4, 18, 30, 'g', 'e', 'd')                  # back
    figure(11, 9, 5, 2, 20, 'n', 'b', 'n')                    # front
    return c.rows()


def community():
    """Two speech bubbles, the newer one in front."""
    c = Canvas()
    back = round_cells(2, 3, 19, 15, 3) | rect_cells(6, 16, 9, 19) | rect_cells(7, 16, 8, 18)
    c.draw(back, 's', 'e', 'g')
    c.rect(5, 7, 15, 7, 'g')
    c.rect(5, 10, 12, 10, 'g')
    front = round_cells(11, 11, 29, 24, 3) | rect_cells(13, 25, 17, 28) | rect_cells(14, 25, 16, 27)
    c.draw(front, 'w', 'w', 'g')
    for x in (15, 19, 23):
        c.rect(x, 16, x + 1, 18, 'n')
    return c.rows()


def hq():
    """A workstation: monitor and tower, the room the club works in."""
    c = Canvas()
    c.draw(rect_cells(5, 21, 15, 22), 's', 'e', 'g')          # monitor base
    c.draw(rect_cells(9, 19, 11, 20), 's', 'e', 'g')          # monitor neck
    c.draw(rect_cells(2, 5, 18, 18), 's', 'e', 'g')           # monitor bezel
    c.rect(4, 7, 16, 16, 'k')
    c.rect(5, 8, 15, 15, 'n')
    c.rect(5, 8, 15, 9, 'b')
    c.rect(5, 8, 6, 15, 'b')
    c.draw(rect_cells(21, 4, 29, 28), 's', 'e', 'g')          # tower
    c.rect(23, 7, 27, 8, 'd')                                 # drives
    c.rect(23, 11, 27, 11, 'd')
    c.p(23, 15, 'G')                                          # power led
    for y in range(19, 26, 2):
        c.rect(23, y, 27, y, 'g')                             # vents
    return c.rows()


def resources():
    """A folder with a sheet in it."""
    c = Canvas()
    c.draw(rect_cells(2, 6, 12, 9), 'y', 'Y', 'o')            # tab
    c.draw(rect_cells(2, 8, 29, 28), 'y', 'Y', 'o')           # back panel
    c.draw(rect_cells(8, 2, 23, 15), 'w', 'w', 'e')           # sheet
    c.rect(11, 6, 20, 6, 'g')
    c.rect(11, 9, 20, 9, 'g')
    c.rect(11, 12, 17, 12, 'g')
    front = rect_cells(2, 13, 29, 28)
    c.draw(front, 'y', 'Y', 'o')                              # front panel
    c.rect(3, 13, 28, 13, 'Y')
    return c.rows()


def join():
    """A key: the way in."""
    c = Canvas()
    bow = disc_cells(16, 9, 8) - disc_cells(16, 9, 4)
    c.draw(bow, 'K', 'L', 'M')
    c.draw(rect_cells(14, 16, 17, 27), 'K', 'L', 'M')         # shaft
    c.draw(rect_cells(18, 21, 21, 22), 'K', 'L', 'M')         # teeth
    c.draw(rect_cells(18, 25, 20, 26), 'K', 'L', 'M')
    return c.rows()


ICONS = {
    'home': home(),
    'about': about(),
    'members': members(),
    'community': community(),
    'hq': hq(),
    'resources': resources(),
    'join': join(),
}


def svg(rows):
    """A char grid as one crisp path per colour, one art pixel per screen pixel."""
    grid = [list(r) for r in rows]
    boxes = {}
    for y in range(len(grid)):
        for x in range(len(grid[y])):
            ch = grid[y][x]
            if ch == '.':
                continue
            w = 1
            while x + w < len(grid[y]) and grid[y][x + w] == ch:
                w += 1
            h = 1
            while y + h < len(grid) and all(grid[y + h][x + i] == ch for i in range(w)):
                h += 1
            for j in range(y, y + h):
                for i in range(x, x + w):
                    grid[j][i] = '.'
            boxes.setdefault(ch, []).append((x, y, w, h))
    parts = []
    for ch, rects in boxes.items():
        d = ''.join(f'M{x} {y}h{w}v{h}h-{w}z' for x, y, w, h in rects)
        parts.append(f'<path fill="{PAL[ch]}" d="{d}"/>')
    return ('<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" '
            'shape-rendering="crispEdges">' + ''.join(parts) + '</svg>')


if __name__ == '__main__':
    for k, rows in ICONS.items():
        assert len(rows) == 32 and all(len(r) == 32 for r in rows), k
        print(f'{k:10s} ok  rects={svg(rows).count("<rect")}  bytes={len(svg(rows))}')
