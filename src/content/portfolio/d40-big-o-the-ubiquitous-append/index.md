---
title: "D40 – Big O & The Ubiquitous Append"
date: "2017-11-13"
description: "“There are no straight lines in nature, business, or algorithms.” Part I – The Big O How long has a person lived? You get a…"
category: "data-science"
tags: []
source: "https://iamalivee.wordpress.com/2017/11/13/d40-big-o-the-ubiquitous-append/"
thumbnail: "./thumbnail.webp"
---

<div class="wp-article">
<p> </p>
<blockquote><p><span>“There are no straight lines in nature, business, or algorithms.”</span></p></blockquote>
<p> </p>
<p><strong>Part I – The Big O   </strong></p>
<p>How long has a person lived? You get a number in response. Does that tell anything about the person? His/her thoughts, ambitions, deeds, obstacles faced and responses, contributions?</p>
<p>How long does this product/algorithm take to run? You get a number in response. Does that tell anything about the process/algorithm? Its complexities, iterations, memory usage, elegance?</p>
<p>In both cases, the devil is in details. Just as it’s unfair to evaluate a person by age, equally unfair is it to evaluate a product/algorithm just by its run time.</p>
<p>So, how do we evaluate any complex product’s efficiency?</p>
<p>If there were a Mister or Miss World contest in the world of algorithms, functionality would be the default eligibility <a href="http://pageantanswers.com/beauty-pageant-judging-criteria-scoring-systems/">criterion</a> and three <a href="https://www.forbes.com/sites/kiriblakeley/2011/09/13/a-miss-universe-judge-tells-all/#67748caa52b9">factors</a> would determine a winner – space, time, and simplicity.</p>
<p>Today we will look at the time component only. (There is branch of science dedicated to measuring time complexities of algorithms – <a href="https://en.wikipedia.org/wiki/Amortized_analysis">Amortized analysis</a>.) <b> </b></p>
<p>Grab a book. How long do you think you’ll take to read a page? Less than a minute. Now if I were to ask you to read the entire book, how long will you take? May be few hours if one were to read continuously without a break, and few days if one read at leisure. Let’s look at another example. It will take few minutes to charge your phone enough to sustain for an hour. And if the phone battery had to last for a day, you need to charge it for few hours.</p>
<p>Do you see the concept of scaling?</p>
<p>For any given fractional input, the product/algorithm looks fairly simple. But as we increase the input (size &amp; variety), product/algorithm gets increasingly complex. (Notice how the output of a process remains indifferent to scale.) Now let’s revisit our question – How long does a product/algorithm take to run? After knowing the concept of scaling, would you still ask the same question? No, I didn’t. An appropriate question to ask is – How does my product/algorithm behave to different inputs (size &amp; variety)?</p>
<p>And that question brings us to <strong><a href="https://en.wikipedia.org/wiki/Big_O_notation">Big O</a></strong>.</p>
<p>A product/algorithm’s Big-O is determined by how it responds to different inputs. How much slower is it if we give it a list of 1000 things to work on instead of a list of 1 thing? How quickly it grows relative to the input, as the input gets arbitrarily large?</p>
<p>So why is it called Big O? In the world of computing, measurements are carried out in multiples of 10. O stands for Order. So when we are talking of an algorithm’s run time, we usually measure is the order in multiples of 10. Such as O(10), O(100), O(1000), etc. (Data science training taught me to think in multiples of 10!)</p>
<p>In generic terms, Big O is measured as O(n), <a href="https://en.wikipedia.org/wiki/Order_of_magnitude">Orders of Magnitude</a>,</p>
<p>where</p>
<p>‘O’ is the Order of the function, and</p>
<p>‘n’ is the magnitude</p>
<p>O(n), order of magnitude, is mathematical term which basically tells the difference between classes of numbers. Think the difference between 10 and 100. If you picture 10 of your closest friends and 100 people, that’s a really big difference. Similarly, the difference between 1,000 and 10,000 is pretty big. Recall guesstimate problems!</p>
<p>Brief history of Big O<em>: The symbol O was first introduced by number theorist <a href="https://en.wikipedia.org/wiki/Paul_Bachmann">Paul Bachmann</a> in 1894, in the second volume of his book Analytische Zahlentheorie (“<a href="https://en.wikipedia.org/wiki/Analytic_number_theory">analytic number theory</a>“), the first volume of which (not yet containing big O notation) was published in 1892. The number theorist <a href="https://en.wikipedia.org/wiki/Edmund_Landau">Edmund Landau</a> adopted it, and was thus inspired to introduce in 1909 the notation o; hence both are now called Landau symbols.</em></p>
<p>Let’s understand it deeper with few real-world examples.</p>
<p><span><strong>Case1: O(1)</strong></span></p>
<p>Here’s a simple example of summing two numbers.</p>
<pre>import time&#10;&#10;start_time = time.time()&#10;&#10;def my_sum(a, b):&#10;&#10;    return a+b&#10;&#10;my_sum(10000000000000, 10000000000000)&#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))</pre>
<p>It’s a simple Python code to sum two numbers. See the graph: No matter how small or big the numbers are, the algorithm will take the same amount of time to run.</p>
<p><img alt="O(1) Data" decoding="async" loading="lazy" src="/archive/26a28edf53ede8f913.webp"/><img alt="O(1)" decoding="async" loading="lazy" src="/archive/a331b25759de9f3412.webp"/></p>
<p> </p>
<p> </p>
<p> </p>
<p> </p>
<p> </p>
<p>What we saw above is an example of O(1) and is called “constant time”. What this means is no matter how big our input is, it always takes the same amount of time to compute things. O(1), constant time, is considered the best case scenario for a function.</p>
<p>Let’s look at another example.</p>
<p><span><strong>Case2: O(n) </strong></span></p>
<p>Here’s a simple Python code, which takes a number as input, checks if it’s in a certain range of numbers, and then, upon passing the condition, raises the number by power of 10.</p>
<pre>import time&#10;&#10;start_time = time.time()&#10;&#10;def item_in_list(to_check, the_list):&#10;&#10;    for item in the_list:&#10;&#10;        if to_check == item:&#10;&#10;          return to_check**10&#10;&#10;    return False&#10;&#10;item_in_list(2.5, [i for i in range(10000)]) &#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))</pre>
<p>Here’s how its Big O looks.</p>
<p><img alt="O(n) Data" decoding="async" loading="lazy" src="/archive/044ac4ffa51332a5b3.webp"/><img alt="O(n)" decoding="async" loading="lazy" src="/archive/cfe61208bbea21959a.webp"/></p>
<p> </p>
<p> </p>
<p> </p>
<p> </p>
<p> </p>
<p>Notice the linearity of the function’s run time. We decipher that as our input size increases, the run time increases. Run time is proportional to input size. In Big O notation, this is known as O(n).</p>
<p><strong>An important note about Big O:</strong> Big-O is all about the approximate worst-case performance of doing something. The worst case for the code above is that the number we’re searching for isn’t in the list at all. (Note: The math term for this is “upper bound”, which means its talking about the mathematical limit of awfulness).</p>
<p><span><strong>Case3: O(n²) </strong></span></p>
<p>Let’s look at another example.</p>
<pre>import time&#10;&#10;start_time = time.time()&#10;&#10;def all_combinations(the_list):&#10; results = [] &#10; i=1&#10; for item in the_list:&#10; for inner_item in the_list:&#10; results.append((item, inner_item)) &#10; i+=1 &#10; &#10;input_list = [i for i in range(10000)]&#10;&#10;all_combinations(input_list)&#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))</pre>
<p>This simple Python code matches every item in the list with every other item in the list. If we gave it an array <code>[1,2,3]</code>, we’d get back</p>
<p><code>[(1,1) (1,2), (1,3), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3)]</code>.</p>
<p>Here’s how its performance looks.</p>
<p><div> <div> <div> <div> <a href="/archive/40641943a712f8f075.webp">   <img alt="O(n2) Data" decoding="async" loading="lazy" src="/archive/40641943a712f8f075.webp"/> </a> </div> </div> <!-- close group --> <div> <div> <a href="/archive/6af846f887b8ccfed4.webp">   <img alt="O(n2)" decoding="async" loading="lazy" src="/archive/6af846f887b8ccfed4.webp"/> </a> </div> </div> <!-- close group --> </div> <!-- close row --> </div></p>
<p>As we can see from the graph, the run time remains constant for a while and shoots up for small increase in input size. Such functions are known as <strong>O(n²)</strong>. This is because for every item in the list (aka <code>n</code> for the input size), we have to do <code>n</code> more operations. So <code>n * n == n^2</code>.</p>
<p><strong>Big O Summary: </strong></p>
<p>Let’s look at the comparison of O(1), O(n), and O(n²).</p>
<p><img alt="Big O summary" decoding="async" loading="lazy" src="/archive/bd59fcf396ffd032c1.webp"/></p>
<p>There are other Big O functions, such as O(log n) O(n log n), etc., but we won’t cover them now. I hope you get the essence of Big O; the fundamental concept remains intact.</p>
<p>So next time if we want to assess a product in terms of time and memory usage, let’s talk Big O!</p>
<p> </p>
<p><strong>Part II – Scaling</strong></p>
<p>Almost every week, during our equivocal team lunch discussions, quetching over food taste persists. I always wondered why. Here’s a reputed vendor, using quality products, and good chefs, and yet the food doesn’t taste good to many. Will lunch prepared by same chef be delicious had he been asked to prepare for a small group of people? Is it a problem of scaling? If so, can we build robots, who can be programmed to add ingredients at a specific intervals during the cooking process? We are deviating. Anyway, back to the scaling.</p>
<p>Over a period of time I realized that the toughest part of solving a problem is to solve it at scale. And furthermore, scaling and integrating with existing product ecosystem is intricate too.</p>
<p>To understand deeper, let’s look at an example again.</p>
<p>Consider an item – Milk. Milk is sold across all retail chain stores. Now what if one were to ask you – which retail chain stores behave similarly in terms of milk price variation? Here we need to compare prices from one store to all other stores. Let’s put some numbers.</p>
<p>Item: Milk</p>
<p>Number of stores: 1500</p>
<p>In order to find which set of stores behave similarly in terms of price variation, we need to compare each store against 1499 stores. It’s a O(n²) problem. Let’s see it pictorially to understand better.</p>
<p><img alt="Scaling2" decoding="async" loading="lazy" src="/archive/2c02c20a4d8144e62e.webp"/></p>
<p>Let’s calculate the number of operations for finding similar price variation behaving stores.</p>
<p>For 1 item-store,</p>
<p>1 store * 1499 stores = 1499 loops</p>
<p>For all 1500 stores,</p>
<p>1500 * 1499 = 2248500. That’s ~2 million loops. And we are still talking about just 1 item!</p>
<p>This is a classic example of O(n²) because we are comparing each store against other 1499 stores. That’s ~ 1500 * 1500. As we saw above, there are situations/problems where we can’t avoid O(n²) functions. Considering the number of operations, our algorithms must be optimized to suit for O(n²) problems.</p>
<p><strong>Part III – The Ubiquitous Append </strong></p>
<p>Virtually all projects I’ve been involved in had one task in common – Append. Wherever scaling exists, append follows.</p>
<p>We test our hypothesis using mathematical models on one item, department, store, etc., tweak models, and finally, upon satisfactory results, scale up the code to run on all items, departments, stores, etc. Upon scaling, we create a final dataset, consisting of forecasted numbers, or classification results at item or department or store level. Though I’m referring to retail industry solutions, I’m sure other industries have similar approaches.</p>
<p>Let’s take the example we are familiar with by now – Milk. Suppose, given an item, we wish to find out which stores exhibit similar price behavior. There are 1500 stores. As we found out earlier, we have a O(n²) problem at hand because of 1500 stores * 1500 stores.</p>
<p>Here’s the outline of the pseudocode –</p>
<pre>for store_X in (1500 stores): &#10;     for store_Y in (1500 stores) != store_X: &#10;          steps to calculate similarity score &#10;          similarity score between store_X and store_Y = Z &#10;          final_dataset = append(Z)</pre>
<p>Append is here! In Python, there are few ways to append loop results to a final table.</p>
<ol>
<li>Pandas DataFrame</li>
<li>Numpy Array</li>
<li>Lists</li>
</ol>
<p>Let’s see how each of them perform at appending at scale. Before we go ahead, let’s declare some system parameters.</p>
<p>OS: Windows 7, 64-bit</p>
<p>Processor: Intel® Xeon® CPU E3-1505M v5 @ 2.80GHz 2.80GHz</p>
<p>RAM: 32 GB</p>
<p>Python version – ‘2.7.13 |Anaconda 4.4.0 (64-bit)| [MSC v.1500 64 bit (AMD64)]’</p>
<p><strong>Append usin<span>g Lists:</span></strong><span> </span></p>
<pre>import time  &#10;&#10;<span>final_list = []</span>&#10;&#10;start_time = time.time() &#10;&#10;for store_X in (1500 stores): &#10;     for store_Y in (1500 stores) != store_X: &#10;          steps to calculate similarity score &#10;          similarity_score = similarity score between store_X and store_Y&#10;          <span>final_list.append([store_X, store_Y, similarity_score])</span>&#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))           &#10;&#10;</pre>
<p> </p>
<p><strong>Append using Numpy Array: </strong></p>
<pre>import numpy as np &#10;import time &#10;&#10;<span>arr = np.empty((0,3)</span> &#10;&#10;start_time = time.time() &#10;&#10;for store_X in (1500 stores): &#10;     for store_Y in (1500 stores) != store_X: &#10;          steps to calculate similarity score &#10;          similarity_score = similarity score between store_X and store_Y&#10;          <span>arr = np.append(arr, np.array([[store_X,store_Y,similarity_score ]]), axis=0)</span>&#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))<strong> </strong></pre>
<p> </p>
<p><strong>Append using Pandas DataFrame: </strong></p>
<pre>import pandas as pd &#10;import time  &#10;&#10;<span>similarity_matrix = pd.DataFrame(columns = ['store1', 'store2','similarity'])</span> &#10;&#10;start_time = time.time() &#10;&#10;for store_X in (1500 stores): &#10;     for store_Y in (1500 stores) != store_X: &#10;          steps to calculate similarity score &#10;          similarity_score = similarity score between store_X and store_Y &#10;          tempdf = pd.DataFrame(dict(store1=[store_X], store2=[store_Y], similarity=[similarity_score])) &#10;          <span>similarity_matrix = similarity_matrix.append(tempdf)</span> &#10;&#10;print("--- %s seconds ---" % (time.time() - start_time))</pre>
<p><strong>For equal number of loops, appending loop/iteration results are – </strong><strong> </strong></p>
<p><strong>list.append took 5 minutes, pandas_dataframe.append took 40 minutes, and Numpy_array.append took 56 minutes. </strong></p>
<p><img alt="lists_numpy_pandas" decoding="async" loading="lazy" src="/archive/19c9082b5eec2c838b.webp"/></p>
<p>Why is it that List append is faster than Pandas append and Numpy array append? We would have to get to the basics.</p>
<p>Python designers foresight is amazing! Two design perfections allows lists to be faster –</p>
<p>a. Lists append is O(1), which means time taken to perform one append operation is constant (as we saw in section Part – I)</p>
<p>b. Memory allocation</p>
<p>Let’s see how these Python design paragons play out with an example.</p>
<p>Here’s a list of size 4:</p>
<p><code><span>[</span><span>1</span><span>,</span> <span>2</span><span>,</span> <span>3, 4</span><span>]</span></code></p>
<p>Suppose you want to add one more element to it. What will Python do? Increase the size of the list by 1 and append the new element? Is size of new list 5?</p>
<p><code><span>[</span><span>1</span><span>,</span> <span>2</span><span>,</span> <span>3, 4, 5</span><span>]</span></code></p>
<p>No. The size of above list is not 5. It’s 8. And there’s lies in the beauty.</p>
<p>Let’s say the list length is n. But instead of requesting enough space for a list of <code>size n + 1</code>, Python arranges to have room for the new list to grow, and it requests space for a list of <code>size 2n</code>. Over-allocating in this way might seem as though it wastes a lot of space—Python allocates up to <code>twice</code> the amount of memory that the list really needs. But the advantage is that if you append items to the list over and over again, the list is moved infrequently.</p>
<p>Let’s dig further.</p>
<p>Suppose, the list reserved size is 8 elements and it doubles in size when space runs out. You want to append 50 elements. Here’s how list append operates:</p>
<p><img alt="List append operation2" decoding="async" loading="lazy" src="/archive/c0fd919131851f4d51.webp"/></p>
<p><em>Without the inherent Python design</em> – to append a list of 50 elements one by one, system would have to allocate space and move list for every append. That is, first 8 elements are appended, and then for every new element, system has to allocate <code>n + 1</code> space, move the <code>n</code> list to<code>n + 1</code> space and then append. That is 50-8 = 42 times space allocation, moving the list to new space and appending happens.</p>
<p><em>With Python design</em> – As we can see in the above table, Python allocates and moves list only 3 times in the above example, instead of 42 times (allocate space and move list for every append). This is achieved by Python by doubling space allocation every time space upper limit is reached.</p>
<p>Simple and wonderful! Isn’t it?</p>
<p>In fact much later did I find that official Python <a href="https://pandas.pydata.org/pandas-docs/stable/generated/pandas.DataFrame.append.html">documents</a> state this under notes section – <em>Iteratively appending rows to a DataFrame can be more computationally intensive than a single concatenate. A better solution is to append those rows to a list and then concatenate the list with the original DataFrame all at once</em>. This is probably the first time I found something on official documents and not on stackoverflow!</p>
<p>So, next time when we use append,</p>
<ul>
<li>first append the rows to a list</li>
<li>convert the list to DataFrame outside of the loop</li>
</ul>
<p><strong>Future work:</strong> Though I don’t know how Spark architecture is, but I have heard that it’s faster than Python. It’ll be interesting to see how same problems scale using PySpark.</p>
<p><strong>Summary:  </strong></p>
<p><strong>Big-O:</strong> Big-O notation is a relative representation of the complexity of an algorithm. It express the run-time/memory-usage in terms of — <em>how quickly it grows relative to the input, as the input gets arbitrarily large</em>. In other words –</p>
<ol>
<li><strong>How quickly the run-time grows</strong>—It’s hard to pin down the <em>exact run-time</em> of an algorithm. It depends on the speed of the processor, what else the computer is running, etc. So instead of talking about the run-time directly, we use Big O notation to talk about <em>how quickly the run-time grows</em>.</li>
<li><strong>Relative to the input</strong>—If we were measuring our run-time directly, we could express our speed in seconds. Since we’re measuring <em>how quickly our run-time grows</em>, we need to express our speed in terms of…something else. With Big O notation, we use the size of the input, which we call “<em><span><span><span><span><span>n</span></span></span></span></span></em>.” So we can say things like the run-time grows “on the order of the size of the input” <span><span><span><span><span><span><span>O</span><span>(</span><span>n</span><span>) </span></span></span></span></span></span></span>or “on the order of the square of the size of the input” O(n²).</li>
<li><strong>As the input gets arbitrarily large</strong>—Our algorithm may have steps that seem expensive when <em><span><span><span>n</span></span></span></em> is small but are eclipsed eventually by other steps as <em><span><span><span>n</span></span></span></em> gets huge. For Big O analysis, we care most about the stuff that grows fastest as the input grows, because everything else is quickly eclipsed as <em><span><span><span><span><span>n</span></span></span></span></span></em> gets very large.</li>
</ol>
<p><b>Append: </b>In Python, use lists/dictionaries for looping and lists for appending data. So, next time when we use append</p>
<ul>
<li>first append the rows to a list</li>
<li>convert the list to DataFrame outside of the loop</li>
</ul>
<p> </p>
<p><strong>Thank you for reading. </strong>I learnt something today. Hope you did too via this article.<strong> </strong>If inadvertently I happen to misstate a fact, I offer my apology. Please allow me to rectify by posting any feedback or comments in the comments section below.</p>
<p>References <a href="https://docs.google.com/document/d/1hKZ_AfscWelSr9Ip8Gq84evnNBfyJotoasXg_lqQ0hE/edit?usp=sharing">here</a>.</p>&#10; </div>
