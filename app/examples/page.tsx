"use client";
import { useTranslation } from "@/hooks/use-translation";
import { CodeBlock } from "@/components/code-block";

export default function BigOExamplesPage() {
  const { t } = useTranslation();

  const codeO1Python = `# O(1) - Acesso constante ao primeiro elemento

def get_first_element(arr):
    # Retorna sempre o primeiro elemento do array (tempo constante)
    return arr[0]


nums = [10, 20, 30, 40]
print(get_first_element(nums))`;

  const codeO1JS = `// O(1) - Acesso constante ao primeiro elemento
function getFirstElement(arr) {
  // Sempre 1 acesso, independentemente do tamanho de arr
  return arr[0];
}

const nums = [10, 20, 30, 40];
console.log(getFirstElement(nums));`;

  const codeO1Java = `// O(1) - Acesso constante ao primeiro elemento
public class BigOConstant {
    public static int getFirstElement(int[] arr) {
        // Sempre 1 acesso
        return arr[0];
    }

    public static void main(String[] args) {
        int[] nums = {10, 20, 30, 40};
        System.out.println(getFirstElement(nums));
    }
}`;

  const codeLogNPython = `# O(log n) - Busca binária em array ORDENADO

def binary_search(sorted_arr, target):
    left = 0
    right = len(sorted_arr) - 1

    while left <= right:
        mid = (left + right) // 2

        if sorted_arr[mid] == target:
            return mid
        if sorted_arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    # Pior caso: não encontrado
    return -1


print(binary_search([1, 3, 5, 7, 9], 7))`;

  const codeLogNJS = `// O(log n) - Busca binária em array ORDENADO

function binarySearch(sortedArr, target) {
  let left = 0;
  let right = sortedArr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (sortedArr[mid] === target) {
      return mid;
    }

    if (sortedArr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  // Pior caso: não encontrado
  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7));`;

  const codeLogNJava = `// O(log n) - Busca binária em array ORDENADO

public class BigOLogN {
    public static int binarySearch(int[] arr, int target) {
        int left = 0;
        int right = arr.length - 1;

        while (left <= right) {
            int mid = (left + right) / 2;

            if (arr[mid] == target) {
                return mid;
            }

            if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        // Pior caso: não encontrado
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9};
        System.out.println(binarySearch(arr, 7));
    }
}`;

  const codeNPython = `# O(n) - Busca linear

def linear_search(arr, target):
    for i, value in enumerate(arr):
        if value == target:
            return i
    # Pior caso: percorre o array inteiro
    return -1


print(linear_search([1, 2, 3, 4, 5], 4))`;

  const codeNJS = `// O(n) - Busca linear

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  // Pior caso: não encontrado
  return -1;
}

console.log(linearSearch([1, 2, 3, 4, 5], 4));`;

  const codeNJava = `// O(n) - Busca linear

public class BigON {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        // Pior caso: não encontrado
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        System.out.println(linearSearch(arr, 4));
    }
}`;

  const codeNLogNPython = `# O(n log n) - Merge Sort

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result


def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)


print(merge_sort([5, 3, 8, 4, 2, 7, 1, 6]))`;

  const codeNLogNJS = `// O(n log n) - Merge Sort

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

console.log(mergeSort([5, 3, 8, 4, 2, 7, 1, 6]));`;

  const codeNLogNJava = `// O(n log n) - Merge Sort

import java.util.Arrays;

public class BigONLogN {
    public static void mergeSort(int[] arr) {
        if (arr.length <= 1) {
            return;
        }

        int mid = arr.length / 2;

        int[] left = Arrays.copyOfRange(arr, 0, mid);
        int[] right = Arrays.copyOfRange(arr, mid, arr.length);

        mergeSort(left);
        mergeSort(right);
        merge(arr, left, right);
    }

    private static void merge(int[] dest, int[] left, int[] right) {
        int i = 0, j = 0, k = 0;

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                dest[k++] = left[i++];
            } else {
                dest[k++] = right[j++];
            }
        }

        while (i < left.length) {
            dest[k++] = left[i++];
        }

        while (j < right.length) {
            dest[k++] = right[j++];
        }
    }

    public static void main(String[] args) {
        int[] arr = {5, 3, 8, 4, 2, 7, 1, 6};
        mergeSort(arr);
        System.out.println(Arrays.toString(arr));
    }
}`;

  const codeN2Python = `# O(n²) - Verifica se há duplicados com dois loops aninhados

def has_duplicate(arr):
    n = len(arr)
    for i in range(n):
        for j in range(i + 1, n):
            if arr[i] == arr[j]:
                return True
    # Pior caso: ~n*(n-1)/2 comparações
    return False


print(has_duplicate([1, 2, 3, 4, 5]))     # False
print(has_duplicate([1, 2, 3, 2, 5]))     # True`;

  const codeN2JS = `// O(n²) - Verifica se há duplicados com dois loops

function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        return true;
      }
    }
  }
  // Pior caso: nenhum elemento é igual
  return false;
}

console.log(hasDuplicate([1, 2, 3, 4, 5]));   // false
console.log(hasDuplicate([1, 2, 3, 2, 5]));   // true`;

  const codeN2Java = `// O(n²) - Verifica se há duplicados com dois loops

public class BigON2 {
    public static boolean hasDuplicate(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[i] == arr[j]) {
                    return true;
                }
            }
        }
        // Pior caso: nenhum elemento é igual
        return false;
    }

    public static void main(String[] args) {
        int[] arr1 = {1, 2, 3, 4, 5};
        int[] arr2 = {1, 2, 3, 2, 5};
        System.out.println(hasDuplicate(arr1)); // false
        System.out.println(hasDuplicate(arr2)); // true
    }
}`;

  const code2PowNPython = `# O(2^n) - Subset Sum recursivo (usa/não usa cada elemento)

def subset_sum_exists(nums, target):
    def backtrack(index, current_sum):
        if current_sum == target:
            return True
        if index == len(nums):
            return False

        # Opção 1: não usar o elemento atual
        if backtrack(index + 1, current_sum):
            return True

        # Opção 2: usar o elemento atual
        if backtrack(index + 1, current_sum + nums[index]):
            return True

        return False

    return backtrack(0, 0)


print(subset_sum_exists([3, 4, 5], 9))  # True
print(subset_sum_exists([3, 4, 5], 2))  # False`;

  const code2PowNJS = `// O(2^n) - Subset Sum recursivo

function subsetSumExists(nums, target) {
  function backtrack(index, currentSum) {
    if (currentSum === target) {
      return true;
    }
    if (index === nums.length) {
      return false;
    }

    // Não usar o elemento atual
    if (backtrack(index + 1, currentSum)) {
      return true;
    }

    // Usar o elemento atual
    if (backtrack(index + 1, currentSum + nums[index])) {
      return true;
    }

    return false;
  }

  return backtrack(0, 0);
}

console.log(subsetSumExists([3, 4, 5], 9)); // true
console.log(subsetSumExists([3, 4, 5], 2)); // false`;

  const code2PowNJava = `// O(2^n) - Subset Sum recursivo

public class BigO2PowerN {
    public static boolean subsetSumExists(int[] nums, int target) {
        return backtrack(nums, target, 0, 0);
    }

    private static boolean backtrack(int[] nums, int target, int index, int currentSum) {
        if (currentSum == target) {
            return true;
        }
        if (index == nums.length) {
            return false;
        }

        // Não usar o elemento atual
        if (backtrack(nums, target, index + 1, currentSum)) {
            return true;
        }

        // Usar o elemento atual
        if (backtrack(nums, target, index + 1, currentSum + nums[index])) {
            return true;
        }

        return false;
    }

    public static void main(String[] args) {
        int[] nums = {3, 4, 5};
        System.out.println(subsetSumExists(nums, 9)); // true
        System.out.println(subsetSumExists(nums, 2)); // false
    }
}`;

  const codeFactorialPython = `# O(n!) - Gera todas as permutações de um array

def permutations(arr):
    result = []

    def backtrack(path, used):
        if len(path) == len(arr):
            result.append(path.copy())
            return

        for i in range(len(arr)):
            if used[i]:
                continue
            used[i] = True
            path.append(arr[i])
            backtrack(path, used)
            path.pop()
            used[i] = False

    backtrack([], [False] * len(arr))
    return result


print(permutations([1, 2, 3]))`;

  const codeFactorialJS = `// O(n!) - Gera todas as permutações de um array

function permutations(arr) {
  const result = [];

  function backtrack(path, used) {
    if (path.length === arr.length) {
      result.push([...path]);
      return;
    }

    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue;

      used[i] = true;
      path.push(arr[i]);
      backtrack(path, used);
      path.pop();
      used[i] = false;
    }
  }

  backtrack([], new Array(arr.length).fill(false));
  return result;
}

console.log(permutations([1, 2, 3]));`;

  const codeFactorialJava = `// O(n!) - Gera todas as permutações de um array

import java.util.ArrayList;
import java.util.List;

public class BigONFactorial {

    public static List<List<Integer>> permutations(int[] arr) {
        List<List<Integer>> result = new ArrayList<List<Integer>>();
        boolean[] used = new boolean[arr.length];
        backtrack(arr, new ArrayList<Integer>(), used, result);
        return result;
    }

    // <- everything in one line here
    private static void backtrack(int[] arr, List<Integer> path, boolean[] used, List<List<Integer>> result) {
        if (path.size() == arr.length) {
            result.add(new ArrayList<Integer>(path));
            return;
        }

        for (int i = 0; i < arr.length; i++) {
            if (used[i]) {
                continue;
            }

            used[i] = true;
            path.add(arr[i]);
            backtrack(arr, path, used, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3};
        List<List<Integer>> perms = permutations(arr);
        System.out.println(perms);
        System.out.println("Total: " + perms.size());
    }
}
`;

  return (
    <div className="min-h-screen">
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:gap-8 sm:py-10 lg:px-8 lg:py-14">
        {/* Hero */}
        <section className="animate-fade-down animate-once animate-duration-700 animate-ease-out">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-100 animate-fade-up animate-once animate-duration-500 animate-delay-100">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            Big O Reference • Python • JavaScript • Java
          </div>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-zinc-50 animate-fade-up animate-once animate-duration-500 animate-delay-200">
            {t("examplesPage.title")}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300 animate-fade-up animate-once animate-duration-500 animate-delay-300">
            {t("examplesPage.description")}
          </p>
        </section>

        {/* Overview */}
        <section className="animate-fade-up animate-once animate-duration-500 animate-delay-[400ms]">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800/70 dark:bg-zinc-900/60 sm:p-6 lg:shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-out">
            <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl dark:text-zinc-50">
              {t("examplesPage.overview")}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {t("examplesPage.overviewDescription")}
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-950/60">
              <table className="min-w-full text-left text-xs text-zinc-700 sm:text-sm dark:text-zinc-200">
                <thead className="bg-zinc-100 text-zinc-600 dark:bg-zinc-900/80 dark:text-zinc-300">
                  <tr>
                    <th className="px-3 py-3 font-semibold sm:px-4">
                      {t("examplesPage.complexity")}
                    </th>
                    <th className="px-3 py-3 font-semibold sm:px-4">
                      {t("examplesPage.name")}
                    </th>
                    <th className="px-3 py-3 font-semibold sm:px-4">
                      {t("examplesPage.intuition")}
                    </th>
                    <th className="px-3 py-3 font-semibold sm:px-4">
                      {t("examplesPage.typicalUseCase")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80">
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(1)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o1.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o1.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o1.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(log n)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.ologn.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.ologn.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.ologn.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(n)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(n log n)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onlogn.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onlogn.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onlogn.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(n²)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on2.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on2.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.on2.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(2ⁿ)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o2n.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o2n.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.o2n.useCase")}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-3 font-mono text-emerald-600 sm:px-4 dark:text-emerald-400">
                      O(n!)
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onf.name")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onf.intuition")}
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {t("examplesPage.onf.useCase")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="space-y-10 sm:space-y-12">
          {/* O(1) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-500">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                1. {t("examplesPage.o1.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.constantTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.constantTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeO1Python} />
              <CodeBlock language="JavaScript" code={codeO1JS} />
              <CodeBlock language="Java" code={codeO1Java} />
            </div>
          </article>

          {/* O(log n) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-[600ms]">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                2. {t("examplesPage.ologn.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.logarithmicTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.logarithmicTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeLogNPython} />
              <CodeBlock language="JavaScript" code={codeLogNJS} />
              <CodeBlock language="Java" code={codeLogNJava} />
            </div>
          </article>

          {/* O(n) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-700">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                3. {t("examplesPage.on.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.linearTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.linearTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeNPython} />
              <CodeBlock language="JavaScript" code={codeNJS} />
              <CodeBlock language="Java" code={codeNJava} />
            </div>
          </article>

          {/* O(n log n) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-[800ms]">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                4. {t("examplesPage.onlogn.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.linearithmicTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.linearithmicTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeNLogNPython} />
              <CodeBlock language="JavaScript" code={codeNLogNJS} />
              <CodeBlock language="Java" code={codeNLogNJava} />
            </div>
          </article>

          {/* O(n²) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-[900ms]">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                5. {t("examplesPage.on2.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.quadraticTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.quadraticTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeN2Python} />
              <CodeBlock language="JavaScript" code={codeN2JS} />
              <CodeBlock language="Java" code={codeN2Java} />
            </div>
          </article>

          {/* O(2^n) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-[1000ms]">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                6. {t("examplesPage.o2n.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.exponentialTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.exponentialTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={code2PowNPython} />
              <CodeBlock language="JavaScript" code={code2PowNJS} />
              <CodeBlock language="Java" code={code2PowNJava} />
            </div>
          </article>

          {/* O(n!) */}
          <article className="space-y-4 animate-fade-up animate-once animate-duration-500 animate-delay-[1100ms]">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                7. {t("examplesPage.onf.name")}
              </p>
              <h2 className="text-lg font-semibold sm:text-xl dark:text-zinc-50">
                {t("examplesPage.factorialTime.title")}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t("examplesPage.factorialTime.description")}
              </p>
            </header>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
              <CodeBlock language="Python" code={codeFactorialPython} />
              <CodeBlock language="JavaScript" code={codeFactorialJS} />
              <CodeBlock language="Java" code={codeFactorialJava} />
            </div>
          </article>
        </section>

        <footer className="mt-4 border-t border-zinc-200 pt-6 dark:border-zinc-800 animate-fade-up animate-once animate-duration-500 animate-delay-[1200ms]">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {t("examplesPage.tip")}
          </p>
        </footer>
      </main>
    </div>
  );
}
